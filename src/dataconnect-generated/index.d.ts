import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface AddSensorData {
  sensor_insert: Sensor_Key;
}

export interface AddSensorVariables {
  type: string;
  lastReadValue: number;
  zoneId: UUIDString;
}

export interface AlertEvent_Key {
  id: UUIDString;
  __typename?: 'AlertEvent_Key';
}

export interface AlertRule_Key {
  id: UUIDString;
  __typename?: 'AlertRule_Key';
}

export interface CreateFarmData {
  farm_insert: Farm_Key;
}

export interface CreateFarmVariables {
  name: string;
  location: string;
}

export interface Farm_Key {
  id: UUIDString;
  __typename?: 'Farm_Key';
}

export interface GetFarmZonesData {
  zones: ({
    name: string;
    sensors_on_zone: ({
      type: string;
      lastReadValue: number;
    })[];
  })[];
}

export interface GetFarmZonesVariables {
  farmId: UUIDString;
}

export interface ListAlertsData {
  alertEvents: ({
    message: string;
    severity: string;
    timestamp: TimestampString;
    sensor: {
      type: string;
    };
    alertRule: {
      metricType: string;
      thresholdValue: number;
    };
  })[];
}

export interface Notification_Key {
  id: UUIDString;
  __typename?: 'Notification_Key';
}

export interface Sensor_Key {
  id: UUIDString;
  __typename?: 'Sensor_Key';
}

export interface Zone_Key {
  id: UUIDString;
  __typename?: 'Zone_Key';
}

interface CreateFarmRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFarmVariables): MutationRef<CreateFarmData, CreateFarmVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateFarmVariables): MutationRef<CreateFarmData, CreateFarmVariables>;
  operationName: string;
}
export const createFarmRef: CreateFarmRef;

export function createFarm(vars: CreateFarmVariables): MutationPromise<CreateFarmData, CreateFarmVariables>;
export function createFarm(dc: DataConnect, vars: CreateFarmVariables): MutationPromise<CreateFarmData, CreateFarmVariables>;

interface AddSensorRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddSensorVariables): MutationRef<AddSensorData, AddSensorVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: AddSensorVariables): MutationRef<AddSensorData, AddSensorVariables>;
  operationName: string;
}
export const addSensorRef: AddSensorRef;

export function addSensor(vars: AddSensorVariables): MutationPromise<AddSensorData, AddSensorVariables>;
export function addSensor(dc: DataConnect, vars: AddSensorVariables): MutationPromise<AddSensorData, AddSensorVariables>;

interface GetFarmZonesRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFarmZonesVariables): QueryRef<GetFarmZonesData, GetFarmZonesVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetFarmZonesVariables): QueryRef<GetFarmZonesData, GetFarmZonesVariables>;
  operationName: string;
}
export const getFarmZonesRef: GetFarmZonesRef;

export function getFarmZones(vars: GetFarmZonesVariables, options?: ExecuteQueryOptions): QueryPromise<GetFarmZonesData, GetFarmZonesVariables>;
export function getFarmZones(dc: DataConnect, vars: GetFarmZonesVariables, options?: ExecuteQueryOptions): QueryPromise<GetFarmZonesData, GetFarmZonesVariables>;

interface ListAlertsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAlertsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAlertsData, undefined>;
  operationName: string;
}
export const listAlertsRef: ListAlertsRef;

export function listAlerts(options?: ExecuteQueryOptions): QueryPromise<ListAlertsData, undefined>;
export function listAlerts(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAlertsData, undefined>;

