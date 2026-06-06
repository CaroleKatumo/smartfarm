# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetFarmZones*](#getfarmzones)
  - [*ListAlerts*](#listalerts)
- [**Mutations**](#mutations)
  - [*CreateFarm*](#createfarm)
  - [*AddSensor*](#addsensor)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetFarmZones
You can execute the `GetFarmZones` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getFarmZones(vars: GetFarmZonesVariables, options?: ExecuteQueryOptions): QueryPromise<GetFarmZonesData, GetFarmZonesVariables>;

interface GetFarmZonesRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFarmZonesVariables): QueryRef<GetFarmZonesData, GetFarmZonesVariables>;
}
export const getFarmZonesRef: GetFarmZonesRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getFarmZones(dc: DataConnect, vars: GetFarmZonesVariables, options?: ExecuteQueryOptions): QueryPromise<GetFarmZonesData, GetFarmZonesVariables>;

interface GetFarmZonesRef {
  ...
  (dc: DataConnect, vars: GetFarmZonesVariables): QueryRef<GetFarmZonesData, GetFarmZonesVariables>;
}
export const getFarmZonesRef: GetFarmZonesRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getFarmZonesRef:
```typescript
const name = getFarmZonesRef.operationName;
console.log(name);
```

### Variables
The `GetFarmZones` query requires an argument of type `GetFarmZonesVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetFarmZonesVariables {
  farmId: UUIDString;
}
```
### Return Type
Recall that executing the `GetFarmZones` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetFarmZonesData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetFarmZonesData {
  zones: ({
    name: string;
    sensors_on_zone: ({
      type: string;
      lastReadValue: number;
    })[];
  })[];
}
```
### Using `GetFarmZones`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getFarmZones, GetFarmZonesVariables } from '@dataconnect/generated';

// The `GetFarmZones` query requires an argument of type `GetFarmZonesVariables`:
const getFarmZonesVars: GetFarmZonesVariables = {
  farmId: ..., 
};

// Call the `getFarmZones()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getFarmZones(getFarmZonesVars);
// Variables can be defined inline as well.
const { data } = await getFarmZones({ farmId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getFarmZones(dataConnect, getFarmZonesVars);

console.log(data.zones);

// Or, you can use the `Promise` API.
getFarmZones(getFarmZonesVars).then((response) => {
  const data = response.data;
  console.log(data.zones);
});
```

### Using `GetFarmZones`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getFarmZonesRef, GetFarmZonesVariables } from '@dataconnect/generated';

// The `GetFarmZones` query requires an argument of type `GetFarmZonesVariables`:
const getFarmZonesVars: GetFarmZonesVariables = {
  farmId: ..., 
};

// Call the `getFarmZonesRef()` function to get a reference to the query.
const ref = getFarmZonesRef(getFarmZonesVars);
// Variables can be defined inline as well.
const ref = getFarmZonesRef({ farmId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getFarmZonesRef(dataConnect, getFarmZonesVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.zones);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.zones);
});
```

## ListAlerts
You can execute the `ListAlerts` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listAlerts(options?: ExecuteQueryOptions): QueryPromise<ListAlertsData, undefined>;

interface ListAlertsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAlertsData, undefined>;
}
export const listAlertsRef: ListAlertsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAlerts(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAlertsData, undefined>;

interface ListAlertsRef {
  ...
  (dc: DataConnect): QueryRef<ListAlertsData, undefined>;
}
export const listAlertsRef: ListAlertsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAlertsRef:
```typescript
const name = listAlertsRef.operationName;
console.log(name);
```

### Variables
The `ListAlerts` query has no variables.
### Return Type
Recall that executing the `ListAlerts` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAlertsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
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
```
### Using `ListAlerts`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAlerts } from '@dataconnect/generated';


// Call the `listAlerts()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAlerts();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAlerts(dataConnect);

console.log(data.alertEvents);

// Or, you can use the `Promise` API.
listAlerts().then((response) => {
  const data = response.data;
  console.log(data.alertEvents);
});
```

### Using `ListAlerts`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAlertsRef } from '@dataconnect/generated';


// Call the `listAlertsRef()` function to get a reference to the query.
const ref = listAlertsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAlertsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.alertEvents);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.alertEvents);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateFarm
You can execute the `CreateFarm` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createFarm(vars: CreateFarmVariables): MutationPromise<CreateFarmData, CreateFarmVariables>;

interface CreateFarmRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFarmVariables): MutationRef<CreateFarmData, CreateFarmVariables>;
}
export const createFarmRef: CreateFarmRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createFarm(dc: DataConnect, vars: CreateFarmVariables): MutationPromise<CreateFarmData, CreateFarmVariables>;

interface CreateFarmRef {
  ...
  (dc: DataConnect, vars: CreateFarmVariables): MutationRef<CreateFarmData, CreateFarmVariables>;
}
export const createFarmRef: CreateFarmRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createFarmRef:
```typescript
const name = createFarmRef.operationName;
console.log(name);
```

### Variables
The `CreateFarm` mutation requires an argument of type `CreateFarmVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateFarmVariables {
  name: string;
  location: string;
}
```
### Return Type
Recall that executing the `CreateFarm` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateFarmData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateFarmData {
  farm_insert: Farm_Key;
}
```
### Using `CreateFarm`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createFarm, CreateFarmVariables } from '@dataconnect/generated';

// The `CreateFarm` mutation requires an argument of type `CreateFarmVariables`:
const createFarmVars: CreateFarmVariables = {
  name: ..., 
  location: ..., 
};

// Call the `createFarm()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createFarm(createFarmVars);
// Variables can be defined inline as well.
const { data } = await createFarm({ name: ..., location: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createFarm(dataConnect, createFarmVars);

console.log(data.farm_insert);

// Or, you can use the `Promise` API.
createFarm(createFarmVars).then((response) => {
  const data = response.data;
  console.log(data.farm_insert);
});
```

### Using `CreateFarm`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createFarmRef, CreateFarmVariables } from '@dataconnect/generated';

// The `CreateFarm` mutation requires an argument of type `CreateFarmVariables`:
const createFarmVars: CreateFarmVariables = {
  name: ..., 
  location: ..., 
};

// Call the `createFarmRef()` function to get a reference to the mutation.
const ref = createFarmRef(createFarmVars);
// Variables can be defined inline as well.
const ref = createFarmRef({ name: ..., location: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createFarmRef(dataConnect, createFarmVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.farm_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.farm_insert);
});
```

## AddSensor
You can execute the `AddSensor` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addSensor(vars: AddSensorVariables): MutationPromise<AddSensorData, AddSensorVariables>;

interface AddSensorRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddSensorVariables): MutationRef<AddSensorData, AddSensorVariables>;
}
export const addSensorRef: AddSensorRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addSensor(dc: DataConnect, vars: AddSensorVariables): MutationPromise<AddSensorData, AddSensorVariables>;

interface AddSensorRef {
  ...
  (dc: DataConnect, vars: AddSensorVariables): MutationRef<AddSensorData, AddSensorVariables>;
}
export const addSensorRef: AddSensorRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addSensorRef:
```typescript
const name = addSensorRef.operationName;
console.log(name);
```

### Variables
The `AddSensor` mutation requires an argument of type `AddSensorVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddSensorVariables {
  type: string;
  lastReadValue: number;
  zoneId: UUIDString;
}
```
### Return Type
Recall that executing the `AddSensor` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddSensorData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddSensorData {
  sensor_insert: Sensor_Key;
}
```
### Using `AddSensor`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addSensor, AddSensorVariables } from '@dataconnect/generated';

// The `AddSensor` mutation requires an argument of type `AddSensorVariables`:
const addSensorVars: AddSensorVariables = {
  type: ..., 
  lastReadValue: ..., 
  zoneId: ..., 
};

// Call the `addSensor()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addSensor(addSensorVars);
// Variables can be defined inline as well.
const { data } = await addSensor({ type: ..., lastReadValue: ..., zoneId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addSensor(dataConnect, addSensorVars);

console.log(data.sensor_insert);

// Or, you can use the `Promise` API.
addSensor(addSensorVars).then((response) => {
  const data = response.data;
  console.log(data.sensor_insert);
});
```

### Using `AddSensor`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addSensorRef, AddSensorVariables } from '@dataconnect/generated';

// The `AddSensor` mutation requires an argument of type `AddSensorVariables`:
const addSensorVars: AddSensorVariables = {
  type: ..., 
  lastReadValue: ..., 
  zoneId: ..., 
};

// Call the `addSensorRef()` function to get a reference to the mutation.
const ref = addSensorRef(addSensorVars);
// Variables can be defined inline as well.
const ref = addSensorRef({ type: ..., lastReadValue: ..., zoneId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addSensorRef(dataConnect, addSensorVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.sensor_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.sensor_insert);
});
```

