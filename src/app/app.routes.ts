import { Routes } from '@angular/router';

import {authGuard} from '@ccs3-operator/shared';

export const QueryParamName = {
  returnUrl: 'returnUrl',
} as const;
export type QueryParamName = (typeof QueryParamName)[keyof typeof QueryParamName];

export const RouteName = {
  diagnostics: 'diagnostics',
  diagnosticsFilterServerLogs: 'filter-server-logs',
  signIn: 'sign-in',
  notifications: 'notifications',
  computerStatuses: 'computer-statuses',
  signedOutSessionStats: 'signed-out-session-stats',
  systemSettings: 'system-settings',
  systemSettingsDeviceGroups: 'device-groups',
  systemSettingsDevices: 'devices',
  systemSettingsTariffs: 'tariffs',
  systemSettingsPrepaidTariffs: 'prepaid-tariffs',
  systemSettingsPrepaidTariffsCreateConstrained: 'create-constrained',
  systemSettingsUsers: 'users',
  systemSettingsRoles: 'roles',
  systemSettingsConfiguration: 'configuration',
  sharedRouteCreate: 'create',
  sharedRouteEdit: 'edit',
  reports: 'reports',
  reportsSignedInUsers: 'signed-in-users',
  reportsShifts: 'shifts',
  reportsDeviceSessions: 'device-sessions',
  signedOutByAdministrator: 'signed-out-by-administrator',
  profileSettings: 'user-profile',
} as const;
export type RouteName = (typeof RouteName)[keyof typeof RouteName];

export const routes: Routes = [
  {
    canMatch: [authGuard],
    path: RouteName.profileSettings,
    loadComponent: () => import('@ccs3-operator/user-profile').then(x => x.UserProfileComponent),
  },
  {
    path: RouteName.signedOutByAdministrator,
    // loadComponent: () => import('@ccs3-operator/signed-out-by-administrator').then(x => x.SignedOutByAdministratorComponent),
    loadComponent: async () => (await import('@ccs3-operator/signed-out-by-administrator')).SignedOutByAdministratorComponent,
  },
  {
    path: RouteName.signIn,
    loadComponent: () => import('@ccs3-operator/sign-in').then(x => x.SignInComponent),
  },
  {
    path: RouteName.notifications,
    loadComponent: () => import('@ccs3-operator/notifications').then(x => x.NotificationListComponent),
  },
  {
    canMatch: [authGuard],
    path: RouteName.computerStatuses,
    loadComponent: () => import('@ccs3-operator/computer-statuses').then(x => x.ComputerStatusesComponent),
  },
  {
    path: RouteName.signedOutSessionStats,
    loadComponent: () => import('@ccs3-operator/signed-out-session-stats').then(x => x.SignedOutSessionStatsComponent),
  },
  {
    canMatch: [authGuard],
    path: RouteName.diagnostics,
    loadComponent: () => import('@ccs3-operator/diagnostics').then(x => x.DiagnosticsComponent),
    children: [
      {
        path: RouteName.diagnosticsFilterServerLogs,
        loadComponent: () => import('@ccs3-operator/diagnostics').then(x => x.FilterServerLogsComponent),
      },
    ],
  },
  {
    path: RouteName.systemSettings,
    canMatch: [authGuard],
    loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.SystemSettingsComponent),
    children: [
      {
        path: RouteName.systemSettingsDeviceGroups,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.DeviceGroupsComponent),
      },
      {
        path: `${RouteName.systemSettingsDeviceGroups}/${RouteName.sharedRouteCreate}`,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.CreateDeviceGroupComponent),
      },
      {
        path: `${RouteName.systemSettingsDeviceGroups}/:deviceGroupId/${RouteName.sharedRouteEdit}`,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.CreateDeviceGroupComponent),
      },
      {
        path: RouteName.systemSettingsDevices,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.DevicesComponent),
      },
      {
        path: `${RouteName.systemSettingsDevices}/${RouteName.sharedRouteCreate}`,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.CreateDeviceComponent),
      },
      {
        path: `${RouteName.systemSettingsDevices}/:deviceId/${RouteName.sharedRouteEdit}`,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.CreateDeviceComponent),
      },
      {
        path: RouteName.systemSettingsTariffs,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.TariffsComponent),
      },
      {
        path: `${RouteName.systemSettingsTariffs}/${RouteName.sharedRouteCreate}`,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.CreateTariffComponent),
      },
      {
        path: `${RouteName.systemSettingsTariffs}/:tariffId/${RouteName.sharedRouteEdit}`,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.CreateTariffComponent),
      },
      {
        path: RouteName.systemSettingsPrepaidTariffs,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.PrepaidTariffsComponent),
      },
      {
        path: `${RouteName.systemSettingsPrepaidTariffs}/${RouteName.sharedRouteCreate}`,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.CreatePrepaidTariffComponent),
      },
      {
        path: `${RouteName.systemSettingsPrepaidTariffs}/:tariffId/${RouteName.sharedRouteEdit}`,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.CreatePrepaidTariffComponent),
      },
      {
        path: `${RouteName.systemSettingsPrepaidTariffs}/${RouteName.systemSettingsPrepaidTariffsCreateConstrained}`,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.CreateConstrainedPrepaidTariffComponent),
      },
      {
        path: RouteName.systemSettingsUsers,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.UsersComponent),
      },
      {
        path: `${RouteName.systemSettingsUsers}/${RouteName.sharedRouteCreate}`,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.CreateUserComponent),
      },
      {
        path: `${RouteName.systemSettingsUsers}/:userId/${RouteName.sharedRouteEdit}`,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.CreateUserComponent),
      },
      {
        path: RouteName.systemSettingsRoles,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.RolesComponent),
      },
      {
        path: `${RouteName.systemSettingsRoles}/${RouteName.sharedRouteCreate}`,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.CreateRoleComponent),
      },
      {
        path: `${RouteName.systemSettingsRoles}/:roleId/${RouteName.sharedRouteEdit}`,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.CreateRoleComponent),
      },
      {
        path: RouteName.systemSettingsConfiguration,
        loadComponent: () => import('@ccs3-operator/system-settings').then(x => x.ConfigurationComponent),
      },
    ]
  },
  {
    canMatch: [authGuard],
    path: RouteName.reports,
    loadComponent: () => import('@ccs3-operator/reports').then(x => x.ReportsComponent),
    children: [
      {
        path: RouteName.reportsSignedInUsers,
        loadComponent: () => import('@ccs3-operator/reports').then(x => x.SignedInUsersComponent),
      },
      {
        path: RouteName.reportsShifts,
        loadComponent: () => import('@ccs3-operator/reports').then(x => x.ShiftsComponent),
      },
      {
        path: RouteName.reportsDeviceSessions,
        loadComponent: () => import('@ccs3-operator/reports').then(x => x.DeviceSessionsComponent),
      },
    ],
  }
];
