import { Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';

import { PermissionName, PermissionsService } from '@ccs3-operator/shared';

@Component({
  selector: 'ccs3-op-missing-permissions',
  imports: [TranslocoDirective],
  templateUrl: './missing-permissions.html',
})
export class MissingPermissions {
  private readonly permissionsSvc = inject(PermissionsService);

  permissionName = input<PermissionName>();
  isMissing = computed(() => {
    const permission = this.permissionName();
    if (!permission) {
      return false;
    }
    return !this.permissionsSvc.hasPermission(permission);
  });
}
