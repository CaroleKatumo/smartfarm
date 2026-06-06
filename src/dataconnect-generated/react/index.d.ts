import { CreateFarmData, CreateFarmVariables, AddSensorData, AddSensorVariables, GetFarmZonesData, GetFarmZonesVariables, ListAlertsData } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateFarm(options?: useDataConnectMutationOptions<CreateFarmData, FirebaseError, CreateFarmVariables>): UseDataConnectMutationResult<CreateFarmData, CreateFarmVariables>;
export function useCreateFarm(dc: DataConnect, options?: useDataConnectMutationOptions<CreateFarmData, FirebaseError, CreateFarmVariables>): UseDataConnectMutationResult<CreateFarmData, CreateFarmVariables>;

export function useAddSensor(options?: useDataConnectMutationOptions<AddSensorData, FirebaseError, AddSensorVariables>): UseDataConnectMutationResult<AddSensorData, AddSensorVariables>;
export function useAddSensor(dc: DataConnect, options?: useDataConnectMutationOptions<AddSensorData, FirebaseError, AddSensorVariables>): UseDataConnectMutationResult<AddSensorData, AddSensorVariables>;

export function useGetFarmZones(vars: GetFarmZonesVariables, options?: useDataConnectQueryOptions<GetFarmZonesData>): UseDataConnectQueryResult<GetFarmZonesData, GetFarmZonesVariables>;
export function useGetFarmZones(dc: DataConnect, vars: GetFarmZonesVariables, options?: useDataConnectQueryOptions<GetFarmZonesData>): UseDataConnectQueryResult<GetFarmZonesData, GetFarmZonesVariables>;

export function useListAlerts(options?: useDataConnectQueryOptions<ListAlertsData>): UseDataConnectQueryResult<ListAlertsData, undefined>;
export function useListAlerts(dc: DataConnect, options?: useDataConnectQueryOptions<ListAlertsData>): UseDataConnectQueryResult<ListAlertsData, undefined>;
