import { Component, inject, signal, WritableSignal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { TranslocoDirective } from '@jsverse/transloco';

import { PermissionName, PermissionsService } from '@ccs3-operator/shared';

@Component({
  selector: 'ccs3-op-system-settings',
  templateUrl: 'system-settings.html',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatButtonModule, TranslocoDirective],
})
export class SystemSettingsComponent {
  private readonly permissionsSvc = inject(PermissionsService);

  readonly signals = this.createSignals();

  createSignals(): Signals {
    const links: Link[] = [
      {
        routerLink: 'devices',
        translationKey: 'Devices'
      },
      {
        routerLink: 'device-groups',
        translationKey: 'Device groups'
      },
      {
        routerLink: 'tariffs',
        translationKey: 'Tariffs'
      },
      {
        routerLink: 'prepaid-tariffs',
        translationKey: 'Prepaid tariffs'
      },
      {
        routerLink: 'users',
        translationKey: 'Users'
      },
      {
        routerLink: 'roles',
        translationKey: 'Roles',
        disabled: !this.permissionsSvc.hasAnyPermission([
          PermissionName.rolesCreate,
          PermissionName.rolesRead,
          PermissionName.rolesUpdate,
        ]),
      },
      {
        routerLink: 'configuration',
        translationKey: 'Configuration',
        disabled: !this.permissionsSvc.hasAnyPermission([
          PermissionName.systemSettingsRead,
          PermissionName.systemSettingsUpdate,
        ]),
      },
    ];
    const signals: Signals = {
      links: signal(links),
    };
    return signals;
  }
}

interface Signals {
  links: WritableSignal<Link[]>;
}

interface Link {
  routerLink: string;
  translationKey: string;
  disabled?: boolean;
}
