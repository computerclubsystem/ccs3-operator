import { Component, computed, DestroyRef, inject, OnInit, Signal, signal, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { translate, TranslocoDirective } from '@jsverse/transloco';
import { forkJoin, Observable } from 'rxjs';

import { IconName, MessageTransportService, NotificationType, SorterService, SortOrder, TimeConverterService, ValidatorsService } from '@ccs3-operator/shared';
import { LinkedListsComponent } from '@ccs3-operator/linked-lists';
import { CreateConstrainedPrepaidTariffReplyMessage, createCreateConstrainedPrepaidTariffRequestMessage, createGetAllDeviceGroupsRequestMessage, createGetConstrainedPrepaidTariffSettingsRequestMessage, DeviceGroup, GetAllDeviceGroupsReplyMessage, GetConstrainedPrepaidTariffSettingsReplyMessage, Message, ReplyMessage, Tariff } from '@ccs3-operator/messages';
import { NotificationService } from '@ccs3-operator/notification';

@Component({
  selector: 'ccs3-op-system-settings-create-constrained-prepaid-tariff',
  templateUrl: 'create-constrained-prepaid-tariff.html',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatCheckboxModule, MatCardModule, MatDividerModule, MatButtonModule, TranslocoDirective,
    LinkedListsComponent
  ]
})
export class CreateConstrainedPrepaidTariffComponent implements OnInit {
  readonly signals = this.createSignals();
  form!: FormGroup<FormControls>;

  private readonly validatorsSvc = inject(ValidatorsService);
  private readonly formBuilder = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly messageTransportSvc = inject(MessageTransportService);
  private readonly notificationSvc = inject(NotificationService);
  private readonly timeConverterSvc = inject(TimeConverterService);
  private readonly sorterSvc = inject(SorterService);
  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    this.form = this.createForm();
    this.init();
  }

  private init(): void {
    this.signals.isLoading.set(true);
    const getConstrainedPrepaidTariffSettingsRequestMsg = createGetConstrainedPrepaidTariffSettingsRequestMessage();
    const getAllDeviceGroupsRequestMsg = createGetAllDeviceGroupsRequestMessage();
    const observables: LoadDataObservablesObject = {
      constrainedPrepaidTariffSettings: this.messageTransportSvc.sendAndAwaitForReply(getConstrainedPrepaidTariffSettingsRequestMsg),
      allDeviceGroups: this.messageTransportSvc.sendAndAwaitForReply(getAllDeviceGroupsRequestMsg),
    };
    forkJoin(observables).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(replyMessages => this.processConstrainedPrepaidTariffDataLoaded(replyMessages as LoadDataMessagesObject));
  }

  private processConstrainedPrepaidTariffDataLoaded(replyMessages: LoadDataMessagesObject): void {
    this.signals.isLoading.set(false);
    if (replyMessages.allDeviceGroups?.header.failure
      || replyMessages.constrainedPrepaidTariffSettings?.header.failure
    ) {
      return;
    }

    if (!replyMessages.constrainedPrepaidTariffSettings.body.constrainedPrepaidTariffSettings) {
      this.signals.constrainedPrepaidTariffsNotSupported.set(true);
      return;
    }

    const tariffSettings = replyMessages.constrainedPrepaidTariffSettings.body.constrainedPrepaidTariffSettings;

    const durationText = this.timeConverterSvc.convertMinutesToTime(tariffSettings.duration);
    this.form.patchValue({
      price: tariffSettings.price,
      duration: durationText,
      canBeStartedByCustomer: true,
      password: tariffSettings.password,
    });

    const tariffDeviceGroups = replyMessages.allDeviceGroups.body.deviceGroups.filter(x => tariffSettings.groupIds.includes(x.id));
    this.sorterSvc.sortBy(tariffDeviceGroups, x => x.name);
    this.signals.tariffDeviceGroups.set(tariffDeviceGroups);
  }

  onSave(): void {
    this.signals.createdTariff.set(null);
    const requestMsg = createCreateConstrainedPrepaidTariffRequestMessage();
    const formValue = this.form.value;
    requestMsg.body.tariff = {
      name: formValue.name!,
      canBeStartedByCustomer: formValue.canBeStartedByCustomer,
      description: formValue.description,
    };
    this.messageTransportSvc.sendAndAwaitForReply(requestMsg).pipe(
      takeUntilDestroyed(this.destroyRef)
    ).subscribe(replyMsg => this.processCreateConstrainedPrepaidTariffReplyMessage(replyMsg as CreateConstrainedPrepaidTariffReplyMessage));
  }

  private processCreateConstrainedPrepaidTariffReplyMessage(replyMsg: CreateConstrainedPrepaidTariffReplyMessage): void {
    if (!replyMsg.header.failure && replyMsg.body.tariff) {
      this.notificationSvc.show(NotificationType.success, translate('Tariff with ID (id) created', { id: replyMsg.body.tariff.id }), null, IconName.check, replyMsg);
      this.signals.createdTariff.set(replyMsg.body.tariff);
      this.form.patchValue({name: ''});
    }
  }

  onGoToList(): void {
    this.router.navigate(['../'], { relativeTo: this.activatedRoute });
  }

  private createForm(): FormGroup<FormControls> {
    const formControls: FormControls = {
      name: new FormControl('', { validators: [Validators.required] }),
      description: new FormControl(),
      duration: new FormControl('', { validators: [Validators.required, this.validatorsSvc.durationValidator] }),
      price: new FormControl(0, { validators: [Validators.required, this.validatorsSvc.priceValidator] }),
      canBeStartedByCustomer: new FormControl(false),
      password: new FormControl(null, { validators: [Validators.required] }),
    };
    formControls.duration.disable();
    formControls.price.disable();
    formControls.password.disable();
    const form = this.formBuilder.group(formControls);
    return form;
  }

  private createSignals(): Signals {
    const isLoading = signal(true);
    const constrainedPrepaidTariffsNotSupported = signal(false);
    const signals: Signals = {
      isLoading: isLoading,
      tariffDeviceGroups: signal<DeviceGroup[]>([]),
      createdTariff: signal(null),
      constrainedPrepaidTariffsNotSupported: constrainedPrepaidTariffsNotSupported,
      isReady: computed(() => !isLoading() && !constrainedPrepaidTariffsNotSupported()),
    };
    return signals;
  }
}

interface LoadDataObservablesObject extends Record<string, Observable<Message<unknown>>> {
  constrainedPrepaidTariffSettings: Observable<Message<unknown>>;
  allDeviceGroups: Observable<Message<unknown>>;
}

interface LoadDataMessagesObject extends Record<string, ReplyMessage<unknown>> {
  constrainedPrepaidTariffSettings: GetConstrainedPrepaidTariffSettingsReplyMessage;
  allDeviceGroups: GetAllDeviceGroupsReplyMessage;
}

export interface FormControls {
  name: FormControl<string | null>;
  description: FormControl<string | null>;
  duration: FormControl<string | null>;
  price: FormControl<number | null>;
  canBeStartedByCustomer: FormControl<boolean | null>;
  password: FormControl<string | null>;
}

interface Signals {
  isLoading: WritableSignal<boolean>;
  constrainedPrepaidTariffsNotSupported: WritableSignal<boolean>;
  isReady: Signal<boolean>;
  tariffDeviceGroups: WritableSignal<DeviceGroup[]>;
  createdTariff: WritableSignal<Tariff | null>;
}
