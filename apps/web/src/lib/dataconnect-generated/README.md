# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `strata`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*GetUserById*](#getuserbyid)
  - [*GetUserByEmail*](#getuserbyemail)
  - [*ListUsersByIds*](#listusersbyids)
  - [*GetUserByVerificationToken*](#getuserbyverificationtoken)
  - [*GetUserByResetToken*](#getuserbyresettoken)
  - [*CountActiveUsers*](#countactiveusers)
  - [*GetRefreshTokenByHash*](#getrefreshtokenbyhash)
  - [*ListActiveRefreshTokensByUser*](#listactiverefreshtokensbyuser)
  - [*GetOrganizationById*](#getorganizationbyid)
  - [*GetOrganizationBySlug*](#getorganizationbyslug)
  - [*ListActiveOrganizations*](#listactiveorganizations)
  - [*ListOrganizationMembersByUser*](#listorganizationmembersbyuser)
  - [*ListOrganizationMembersByOrg*](#listorganizationmembersbyorg)
  - [*GetOrganizationMemberById*](#getorganizationmemberbyid)
  - [*GetOrganizationMemberByOrgAndUser*](#getorganizationmemberbyorganduser)
  - [*ListInvitationsByOrg*](#listinvitationsbyorg)
  - [*GetInvitationById*](#getinvitationbyid)
  - [*GetInvitationByTokenHash*](#getinvitationbytokenhash)
  - [*GetPendingInvitation*](#getpendinginvitation)
  - [*ListTeamsByOrg*](#listteamsbyorg)
  - [*GetTeamByOrgAndName*](#getteambyorgandname)
  - [*ListTeamsByIds*](#listteamsbyids)
  - [*GetTeamById*](#getteambyid)
  - [*ListTeamMembersByOrg*](#listteammembersbyorg)
  - [*ListTeamMembersByTeam*](#listteammembersbyteam)
  - [*ListProjectsByOrg*](#listprojectsbyorg)
  - [*GetProjectById*](#getprojectbyid)
  - [*GetProjectByKey*](#getprojectbykey)
  - [*ListProjectsByIds*](#listprojectsbyids)
  - [*ListProjectMembersByOrg*](#listprojectmembersbyorg)
  - [*ListProjectMembersByProject*](#listprojectmembersbyproject)
  - [*ListLabelsByOrg*](#listlabelsbyorg)
  - [*ListLabelsByIds*](#listlabelsbyids)
  - [*GetLabelById*](#getlabelbyid)
  - [*ListTasksByProject*](#listtasksbyproject)
  - [*ListTasksByOrg*](#listtasksbyorg)
  - [*ListUpcomingTasks*](#listupcomingtasks)
  - [*GetTaskById*](#gettaskbyid)
  - [*ListTaskChecklistsByOrg*](#listtaskchecklistsbyorg)
  - [*ListTaskChecklistsByTask*](#listtaskchecklistsbytask)
  - [*GetTaskChecklistById*](#gettaskchecklistbyid)
  - [*ListTaskCommentsByTask*](#listtaskcommentsbytask)
  - [*ListTaskCommentsByOrg*](#listtaskcommentsbyorg)
  - [*GetTaskCommentById*](#gettaskcommentbyid)
  - [*ListAttachmentsByOrg*](#listattachmentsbyorg)
  - [*GetAttachmentById*](#getattachmentbyid)
  - [*ListNotifications*](#listnotifications)
  - [*GetNotificationById*](#getnotificationbyid)
  - [*ListActivityLogsByOrg*](#listactivitylogsbyorg)
  - [*CountAllProjects*](#countallprojects)
  - [*CountAllTasks*](#countalltasks)
- [**Mutations**](#mutations)
  - [*CreateUser*](#createuser)
  - [*UpdateUser*](#updateuser)
  - [*CreateRefreshToken*](#createrefreshtoken)
  - [*RevokeRefreshToken*](#revokerefreshtoken)
  - [*RevokeRefreshTokenIfActive*](#revokerefreshtokenifactive)
  - [*RevokeRefreshTokenFamily*](#revokerefreshtokenfamily)
  - [*RevokeRefreshTokenByHash*](#revokerefreshtokenbyhash)
  - [*RevokeAllUserRefreshTokens*](#revokealluserrefreshtokens)
  - [*RevokeOtherUserRefreshTokens*](#revokeotheruserrefreshtokens)
  - [*CreateOrganization*](#createorganization)
  - [*CreateOrganizationWithOwner*](#createorganizationwithowner)
  - [*UpdateOrganization*](#updateorganization)
  - [*CreateOrganizationMember*](#createorganizationmember)
  - [*UpdateOrganizationMember*](#updateorganizationmember)
  - [*DeleteOrganizationMember*](#deleteorganizationmember)
  - [*CreateInvitation*](#createinvitation)
  - [*UpdateInvitation*](#updateinvitation)
  - [*CreateTeam*](#createteam)
  - [*UpdateTeam*](#updateteam)
  - [*CreateTeamMember*](#createteammember)
  - [*UpdateTeamMember*](#updateteammember)
  - [*DeleteTeamMemberByTeamAndUser*](#deleteteammemberbyteamanduser)
  - [*DeleteTeamMembersByTeam*](#deleteteammembersbyteam)
  - [*DeleteTeamMembersByOrgAndUser*](#deleteteammembersbyorganduser)
  - [*CreateProject*](#createproject)
  - [*UpdateProject*](#updateproject)
  - [*ClearTeamFromProjects*](#clearteamfromprojects)
  - [*IncrementProjectTaskCounter*](#incrementprojecttaskcounter)
  - [*CreateProjectMember*](#createprojectmember)
  - [*UpdateProjectMember*](#updateprojectmember)
  - [*DeleteProjectMemberByProjectAndUser*](#deleteprojectmemberbyprojectanduser)
  - [*DeleteProjectMembersByOrgAndUser*](#deleteprojectmembersbyorganduser)
  - [*CreateLabel*](#createlabel)
  - [*UpdateLabel*](#updatelabel)
  - [*DeleteLabel*](#deletelabel)
  - [*CreateTask*](#createtask)
  - [*UpdateTask*](#updatetask)
  - [*SoftDeleteTasksByProject*](#softdeletetasksbyproject)
  - [*ClaimTaskDeadlineReminder*](#claimtaskdeadlinereminder)
  - [*AddTaskLabel*](#addtasklabel)
  - [*RemoveTaskLabelsByTask*](#removetasklabelsbytask)
  - [*CreateTaskChecklist*](#createtaskchecklist)
  - [*CreateTaskChecklistItem*](#createtaskchecklistitem)
  - [*UpdateTaskChecklistItem*](#updatetaskchecklistitem)
  - [*DeleteTaskChecklistItem*](#deletetaskchecklistitem)
  - [*CreateTaskComment*](#createtaskcomment)
  - [*UpdateTaskComment*](#updatetaskcomment)
  - [*CreateAttachment*](#createattachment)
  - [*SoftDeleteAttachment*](#softdeleteattachment)
  - [*CreateNotification*](#createnotification)
  - [*MarkNotificationRead*](#marknotificationread)
  - [*MarkAllNotificationsRead*](#markallnotificationsread)
  - [*DeleteNotification*](#deletenotification)
  - [*CreateActivityLog*](#createactivitylog)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `strata`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@strata/dataconnect-web` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@strata/dataconnect-web';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@strata/dataconnect-web';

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

Below are examples of how to use the `strata` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## GetUserById
You can execute the `GetUserById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getUserById(vars: GetUserByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByIdData, GetUserByIdVariables>;

interface GetUserByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByIdVariables): QueryRef<GetUserByIdData, GetUserByIdVariables>;
}
export const getUserByIdRef: GetUserByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUserById(dc: DataConnect, vars: GetUserByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByIdData, GetUserByIdVariables>;

interface GetUserByIdRef {
  ...
  (dc: DataConnect, vars: GetUserByIdVariables): QueryRef<GetUserByIdData, GetUserByIdVariables>;
}
export const getUserByIdRef: GetUserByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUserByIdRef:
```typescript
const name = getUserByIdRef.operationName;
console.log(name);
```

### Variables
The `GetUserById` query requires an argument of type `GetUserByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetUserByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetUserById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUserByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetUserByIdData {
  user?: {
    id: UUIDString;
    name: string;
    email: string;
    passwordHash: string;
    avatarUrl?: string | null;
    avatarStorageKey?: string | null;
    jobTitle?: string | null;
    bio?: string | null;
    platformRole: PlatformRole;
    isEmailVerified: boolean;
    emailVerificationTokenHash?: string | null;
    emailVerificationExpiresAt?: TimestampString | null;
    passwordResetTokenHash?: string | null;
    passwordResetExpiresAt?: TimestampString | null;
    notificationPreferences: unknown;
    lastLoginAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & User_Key;
}
```
### Using `GetUserById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUserById, GetUserByIdVariables } from '@strata/dataconnect-web';

// The `GetUserById` query requires an argument of type `GetUserByIdVariables`:
const getUserByIdVars: GetUserByIdVariables = {
  id: ..., 
};

// Call the `getUserById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUserById(getUserByIdVars);
// Variables can be defined inline as well.
const { data } = await getUserById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUserById(dataConnect, getUserByIdVars);

console.log(data.user);

// Or, you can use the `Promise` API.
getUserById(getUserByIdVars).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

### Using `GetUserById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUserByIdRef, GetUserByIdVariables } from '@strata/dataconnect-web';

// The `GetUserById` query requires an argument of type `GetUserByIdVariables`:
const getUserByIdVars: GetUserByIdVariables = {
  id: ..., 
};

// Call the `getUserByIdRef()` function to get a reference to the query.
const ref = getUserByIdRef(getUserByIdVars);
// Variables can be defined inline as well.
const ref = getUserByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUserByIdRef(dataConnect, getUserByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.user);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.user);
});
```

## GetUserByEmail
You can execute the `GetUserByEmail` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getUserByEmail(vars: GetUserByEmailVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByEmailData, GetUserByEmailVariables>;

interface GetUserByEmailRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByEmailVariables): QueryRef<GetUserByEmailData, GetUserByEmailVariables>;
}
export const getUserByEmailRef: GetUserByEmailRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUserByEmail(dc: DataConnect, vars: GetUserByEmailVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByEmailData, GetUserByEmailVariables>;

interface GetUserByEmailRef {
  ...
  (dc: DataConnect, vars: GetUserByEmailVariables): QueryRef<GetUserByEmailData, GetUserByEmailVariables>;
}
export const getUserByEmailRef: GetUserByEmailRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUserByEmailRef:
```typescript
const name = getUserByEmailRef.operationName;
console.log(name);
```

### Variables
The `GetUserByEmail` query requires an argument of type `GetUserByEmailVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetUserByEmailVariables {
  email: string;
}
```
### Return Type
Recall that executing the `GetUserByEmail` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUserByEmailData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetUserByEmailData {
  users: ({
    id: UUIDString;
    name: string;
    email: string;
    passwordHash: string;
    avatarUrl?: string | null;
    avatarStorageKey?: string | null;
    jobTitle?: string | null;
    bio?: string | null;
    platformRole: PlatformRole;
    isEmailVerified: boolean;
    emailVerificationTokenHash?: string | null;
    emailVerificationExpiresAt?: TimestampString | null;
    passwordResetTokenHash?: string | null;
    passwordResetExpiresAt?: TimestampString | null;
    notificationPreferences: unknown;
    lastLoginAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & User_Key)[];
}
```
### Using `GetUserByEmail`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUserByEmail, GetUserByEmailVariables } from '@strata/dataconnect-web';

// The `GetUserByEmail` query requires an argument of type `GetUserByEmailVariables`:
const getUserByEmailVars: GetUserByEmailVariables = {
  email: ..., 
};

// Call the `getUserByEmail()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUserByEmail(getUserByEmailVars);
// Variables can be defined inline as well.
const { data } = await getUserByEmail({ email: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUserByEmail(dataConnect, getUserByEmailVars);

console.log(data.users);

// Or, you can use the `Promise` API.
getUserByEmail(getUserByEmailVars).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `GetUserByEmail`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUserByEmailRef, GetUserByEmailVariables } from '@strata/dataconnect-web';

// The `GetUserByEmail` query requires an argument of type `GetUserByEmailVariables`:
const getUserByEmailVars: GetUserByEmailVariables = {
  email: ..., 
};

// Call the `getUserByEmailRef()` function to get a reference to the query.
const ref = getUserByEmailRef(getUserByEmailVars);
// Variables can be defined inline as well.
const ref = getUserByEmailRef({ email: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUserByEmailRef(dataConnect, getUserByEmailVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## ListUsersByIds
You can execute the `ListUsersByIds` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listUsersByIds(vars: ListUsersByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListUsersByIdsData, ListUsersByIdsVariables>;

interface ListUsersByIdsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListUsersByIdsVariables): QueryRef<ListUsersByIdsData, ListUsersByIdsVariables>;
}
export const listUsersByIdsRef: ListUsersByIdsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listUsersByIds(dc: DataConnect, vars: ListUsersByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListUsersByIdsData, ListUsersByIdsVariables>;

interface ListUsersByIdsRef {
  ...
  (dc: DataConnect, vars: ListUsersByIdsVariables): QueryRef<ListUsersByIdsData, ListUsersByIdsVariables>;
}
export const listUsersByIdsRef: ListUsersByIdsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listUsersByIdsRef:
```typescript
const name = listUsersByIdsRef.operationName;
console.log(name);
```

### Variables
The `ListUsersByIds` query requires an argument of type `ListUsersByIdsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListUsersByIdsVariables {
  ids: UUIDString[];
}
```
### Return Type
Recall that executing the `ListUsersByIds` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListUsersByIdsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListUsersByIdsData {
  users: ({
    id: UUIDString;
    name: string;
    email: string;
    avatarUrl?: string | null;
    avatarStorageKey?: string | null;
    jobTitle?: string | null;
    bio?: string | null;
    platformRole: PlatformRole;
    isEmailVerified: boolean;
    notificationPreferences: unknown;
    lastLoginAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & User_Key)[];
}
```
### Using `ListUsersByIds`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listUsersByIds, ListUsersByIdsVariables } from '@strata/dataconnect-web';

// The `ListUsersByIds` query requires an argument of type `ListUsersByIdsVariables`:
const listUsersByIdsVars: ListUsersByIdsVariables = {
  ids: ..., 
};

// Call the `listUsersByIds()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listUsersByIds(listUsersByIdsVars);
// Variables can be defined inline as well.
const { data } = await listUsersByIds({ ids: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listUsersByIds(dataConnect, listUsersByIdsVars);

console.log(data.users);

// Or, you can use the `Promise` API.
listUsersByIds(listUsersByIdsVars).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `ListUsersByIds`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listUsersByIdsRef, ListUsersByIdsVariables } from '@strata/dataconnect-web';

// The `ListUsersByIds` query requires an argument of type `ListUsersByIdsVariables`:
const listUsersByIdsVars: ListUsersByIdsVariables = {
  ids: ..., 
};

// Call the `listUsersByIdsRef()` function to get a reference to the query.
const ref = listUsersByIdsRef(listUsersByIdsVars);
// Variables can be defined inline as well.
const ref = listUsersByIdsRef({ ids: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listUsersByIdsRef(dataConnect, listUsersByIdsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## GetUserByVerificationToken
You can execute the `GetUserByVerificationToken` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getUserByVerificationToken(vars: GetUserByVerificationTokenVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByVerificationTokenData, GetUserByVerificationTokenVariables>;

interface GetUserByVerificationTokenRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByVerificationTokenVariables): QueryRef<GetUserByVerificationTokenData, GetUserByVerificationTokenVariables>;
}
export const getUserByVerificationTokenRef: GetUserByVerificationTokenRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUserByVerificationToken(dc: DataConnect, vars: GetUserByVerificationTokenVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByVerificationTokenData, GetUserByVerificationTokenVariables>;

interface GetUserByVerificationTokenRef {
  ...
  (dc: DataConnect, vars: GetUserByVerificationTokenVariables): QueryRef<GetUserByVerificationTokenData, GetUserByVerificationTokenVariables>;
}
export const getUserByVerificationTokenRef: GetUserByVerificationTokenRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUserByVerificationTokenRef:
```typescript
const name = getUserByVerificationTokenRef.operationName;
console.log(name);
```

### Variables
The `GetUserByVerificationToken` query requires an argument of type `GetUserByVerificationTokenVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetUserByVerificationTokenVariables {
  tokenHash: string;
}
```
### Return Type
Recall that executing the `GetUserByVerificationToken` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUserByVerificationTokenData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetUserByVerificationTokenData {
  users: ({
    id: UUIDString;
    name: string;
    email: string;
    avatarUrl?: string | null;
    jobTitle?: string | null;
    bio?: string | null;
    platformRole: PlatformRole;
    isEmailVerified: boolean;
    emailVerificationExpiresAt?: TimestampString | null;
    notificationPreferences: unknown;
    lastLoginAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & User_Key)[];
}
```
### Using `GetUserByVerificationToken`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUserByVerificationToken, GetUserByVerificationTokenVariables } from '@strata/dataconnect-web';

// The `GetUserByVerificationToken` query requires an argument of type `GetUserByVerificationTokenVariables`:
const getUserByVerificationTokenVars: GetUserByVerificationTokenVariables = {
  tokenHash: ..., 
};

// Call the `getUserByVerificationToken()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUserByVerificationToken(getUserByVerificationTokenVars);
// Variables can be defined inline as well.
const { data } = await getUserByVerificationToken({ tokenHash: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUserByVerificationToken(dataConnect, getUserByVerificationTokenVars);

console.log(data.users);

// Or, you can use the `Promise` API.
getUserByVerificationToken(getUserByVerificationTokenVars).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `GetUserByVerificationToken`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUserByVerificationTokenRef, GetUserByVerificationTokenVariables } from '@strata/dataconnect-web';

// The `GetUserByVerificationToken` query requires an argument of type `GetUserByVerificationTokenVariables`:
const getUserByVerificationTokenVars: GetUserByVerificationTokenVariables = {
  tokenHash: ..., 
};

// Call the `getUserByVerificationTokenRef()` function to get a reference to the query.
const ref = getUserByVerificationTokenRef(getUserByVerificationTokenVars);
// Variables can be defined inline as well.
const ref = getUserByVerificationTokenRef({ tokenHash: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUserByVerificationTokenRef(dataConnect, getUserByVerificationTokenVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## GetUserByResetToken
You can execute the `GetUserByResetToken` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getUserByResetToken(vars: GetUserByResetTokenVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByResetTokenData, GetUserByResetTokenVariables>;

interface GetUserByResetTokenRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetUserByResetTokenVariables): QueryRef<GetUserByResetTokenData, GetUserByResetTokenVariables>;
}
export const getUserByResetTokenRef: GetUserByResetTokenRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getUserByResetToken(dc: DataConnect, vars: GetUserByResetTokenVariables, options?: ExecuteQueryOptions): QueryPromise<GetUserByResetTokenData, GetUserByResetTokenVariables>;

interface GetUserByResetTokenRef {
  ...
  (dc: DataConnect, vars: GetUserByResetTokenVariables): QueryRef<GetUserByResetTokenData, GetUserByResetTokenVariables>;
}
export const getUserByResetTokenRef: GetUserByResetTokenRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getUserByResetTokenRef:
```typescript
const name = getUserByResetTokenRef.operationName;
console.log(name);
```

### Variables
The `GetUserByResetToken` query requires an argument of type `GetUserByResetTokenVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetUserByResetTokenVariables {
  tokenHash: string;
}
```
### Return Type
Recall that executing the `GetUserByResetToken` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetUserByResetTokenData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetUserByResetTokenData {
  users: ({
    id: UUIDString;
    name: string;
    email: string;
    passwordResetExpiresAt?: TimestampString | null;
    createdAt: TimestampString;
  } & User_Key)[];
}
```
### Using `GetUserByResetToken`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getUserByResetToken, GetUserByResetTokenVariables } from '@strata/dataconnect-web';

// The `GetUserByResetToken` query requires an argument of type `GetUserByResetTokenVariables`:
const getUserByResetTokenVars: GetUserByResetTokenVariables = {
  tokenHash: ..., 
};

// Call the `getUserByResetToken()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getUserByResetToken(getUserByResetTokenVars);
// Variables can be defined inline as well.
const { data } = await getUserByResetToken({ tokenHash: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getUserByResetToken(dataConnect, getUserByResetTokenVars);

console.log(data.users);

// Or, you can use the `Promise` API.
getUserByResetToken(getUserByResetTokenVars).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `GetUserByResetToken`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getUserByResetTokenRef, GetUserByResetTokenVariables } from '@strata/dataconnect-web';

// The `GetUserByResetToken` query requires an argument of type `GetUserByResetTokenVariables`:
const getUserByResetTokenVars: GetUserByResetTokenVariables = {
  tokenHash: ..., 
};

// Call the `getUserByResetTokenRef()` function to get a reference to the query.
const ref = getUserByResetTokenRef(getUserByResetTokenVars);
// Variables can be defined inline as well.
const ref = getUserByResetTokenRef({ tokenHash: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getUserByResetTokenRef(dataConnect, getUserByResetTokenVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## CountActiveUsers
You can execute the `CountActiveUsers` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
countActiveUsers(options?: ExecuteQueryOptions): QueryPromise<CountActiveUsersData, undefined>;

interface CountActiveUsersRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<CountActiveUsersData, undefined>;
}
export const countActiveUsersRef: CountActiveUsersRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
countActiveUsers(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<CountActiveUsersData, undefined>;

interface CountActiveUsersRef {
  ...
  (dc: DataConnect): QueryRef<CountActiveUsersData, undefined>;
}
export const countActiveUsersRef: CountActiveUsersRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the countActiveUsersRef:
```typescript
const name = countActiveUsersRef.operationName;
console.log(name);
```

### Variables
The `CountActiveUsers` query has no variables.
### Return Type
Recall that executing the `CountActiveUsers` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CountActiveUsersData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CountActiveUsersData {
  users: ({
    id: UUIDString;
  } & User_Key)[];
}
```
### Using `CountActiveUsers`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, countActiveUsers } from '@strata/dataconnect-web';


// Call the `countActiveUsers()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await countActiveUsers();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await countActiveUsers(dataConnect);

console.log(data.users);

// Or, you can use the `Promise` API.
countActiveUsers().then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

### Using `CountActiveUsers`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, countActiveUsersRef } from '@strata/dataconnect-web';


// Call the `countActiveUsersRef()` function to get a reference to the query.
const ref = countActiveUsersRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = countActiveUsersRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.users);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.users);
});
```

## GetRefreshTokenByHash
You can execute the `GetRefreshTokenByHash` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getRefreshTokenByHash(vars: GetRefreshTokenByHashVariables, options?: ExecuteQueryOptions): QueryPromise<GetRefreshTokenByHashData, GetRefreshTokenByHashVariables>;

interface GetRefreshTokenByHashRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetRefreshTokenByHashVariables): QueryRef<GetRefreshTokenByHashData, GetRefreshTokenByHashVariables>;
}
export const getRefreshTokenByHashRef: GetRefreshTokenByHashRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getRefreshTokenByHash(dc: DataConnect, vars: GetRefreshTokenByHashVariables, options?: ExecuteQueryOptions): QueryPromise<GetRefreshTokenByHashData, GetRefreshTokenByHashVariables>;

interface GetRefreshTokenByHashRef {
  ...
  (dc: DataConnect, vars: GetRefreshTokenByHashVariables): QueryRef<GetRefreshTokenByHashData, GetRefreshTokenByHashVariables>;
}
export const getRefreshTokenByHashRef: GetRefreshTokenByHashRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getRefreshTokenByHashRef:
```typescript
const name = getRefreshTokenByHashRef.operationName;
console.log(name);
```

### Variables
The `GetRefreshTokenByHash` query requires an argument of type `GetRefreshTokenByHashVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetRefreshTokenByHashVariables {
  tokenHash: string;
}
```
### Return Type
Recall that executing the `GetRefreshTokenByHash` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetRefreshTokenByHashData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetRefreshTokenByHashData {
  refreshTokens: ({
    id: UUIDString;
    userId: UUIDString;
    familyId: string;
    tokenHash: string;
    expiresAt: TimestampString;
    revokedAt?: TimestampString | null;
    replacedByHash?: string | null;
    userAgent?: string | null;
    ipAddress?: string | null;
    createdAt: TimestampString;
  } & RefreshToken_Key)[];
}
```
### Using `GetRefreshTokenByHash`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getRefreshTokenByHash, GetRefreshTokenByHashVariables } from '@strata/dataconnect-web';

// The `GetRefreshTokenByHash` query requires an argument of type `GetRefreshTokenByHashVariables`:
const getRefreshTokenByHashVars: GetRefreshTokenByHashVariables = {
  tokenHash: ..., 
};

// Call the `getRefreshTokenByHash()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getRefreshTokenByHash(getRefreshTokenByHashVars);
// Variables can be defined inline as well.
const { data } = await getRefreshTokenByHash({ tokenHash: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getRefreshTokenByHash(dataConnect, getRefreshTokenByHashVars);

console.log(data.refreshTokens);

// Or, you can use the `Promise` API.
getRefreshTokenByHash(getRefreshTokenByHashVars).then((response) => {
  const data = response.data;
  console.log(data.refreshTokens);
});
```

### Using `GetRefreshTokenByHash`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getRefreshTokenByHashRef, GetRefreshTokenByHashVariables } from '@strata/dataconnect-web';

// The `GetRefreshTokenByHash` query requires an argument of type `GetRefreshTokenByHashVariables`:
const getRefreshTokenByHashVars: GetRefreshTokenByHashVariables = {
  tokenHash: ..., 
};

// Call the `getRefreshTokenByHashRef()` function to get a reference to the query.
const ref = getRefreshTokenByHashRef(getRefreshTokenByHashVars);
// Variables can be defined inline as well.
const ref = getRefreshTokenByHashRef({ tokenHash: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getRefreshTokenByHashRef(dataConnect, getRefreshTokenByHashVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.refreshTokens);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.refreshTokens);
});
```

## ListActiveRefreshTokensByUser
You can execute the `ListActiveRefreshTokensByUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listActiveRefreshTokensByUser(vars: ListActiveRefreshTokensByUserVariables, options?: ExecuteQueryOptions): QueryPromise<ListActiveRefreshTokensByUserData, ListActiveRefreshTokensByUserVariables>;

interface ListActiveRefreshTokensByUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListActiveRefreshTokensByUserVariables): QueryRef<ListActiveRefreshTokensByUserData, ListActiveRefreshTokensByUserVariables>;
}
export const listActiveRefreshTokensByUserRef: ListActiveRefreshTokensByUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listActiveRefreshTokensByUser(dc: DataConnect, vars: ListActiveRefreshTokensByUserVariables, options?: ExecuteQueryOptions): QueryPromise<ListActiveRefreshTokensByUserData, ListActiveRefreshTokensByUserVariables>;

interface ListActiveRefreshTokensByUserRef {
  ...
  (dc: DataConnect, vars: ListActiveRefreshTokensByUserVariables): QueryRef<ListActiveRefreshTokensByUserData, ListActiveRefreshTokensByUserVariables>;
}
export const listActiveRefreshTokensByUserRef: ListActiveRefreshTokensByUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listActiveRefreshTokensByUserRef:
```typescript
const name = listActiveRefreshTokensByUserRef.operationName;
console.log(name);
```

### Variables
The `ListActiveRefreshTokensByUser` query requires an argument of type `ListActiveRefreshTokensByUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListActiveRefreshTokensByUserVariables {
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `ListActiveRefreshTokensByUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListActiveRefreshTokensByUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListActiveRefreshTokensByUserData {
  refreshTokens: ({
    id: UUIDString;
    userId: UUIDString;
    familyId: string;
    expiresAt: TimestampString;
    userAgent?: string | null;
    ipAddress?: string | null;
    createdAt: TimestampString;
  } & RefreshToken_Key)[];
}
```
### Using `ListActiveRefreshTokensByUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listActiveRefreshTokensByUser, ListActiveRefreshTokensByUserVariables } from '@strata/dataconnect-web';

// The `ListActiveRefreshTokensByUser` query requires an argument of type `ListActiveRefreshTokensByUserVariables`:
const listActiveRefreshTokensByUserVars: ListActiveRefreshTokensByUserVariables = {
  userId: ..., 
};

// Call the `listActiveRefreshTokensByUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listActiveRefreshTokensByUser(listActiveRefreshTokensByUserVars);
// Variables can be defined inline as well.
const { data } = await listActiveRefreshTokensByUser({ userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listActiveRefreshTokensByUser(dataConnect, listActiveRefreshTokensByUserVars);

console.log(data.refreshTokens);

// Or, you can use the `Promise` API.
listActiveRefreshTokensByUser(listActiveRefreshTokensByUserVars).then((response) => {
  const data = response.data;
  console.log(data.refreshTokens);
});
```

### Using `ListActiveRefreshTokensByUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listActiveRefreshTokensByUserRef, ListActiveRefreshTokensByUserVariables } from '@strata/dataconnect-web';

// The `ListActiveRefreshTokensByUser` query requires an argument of type `ListActiveRefreshTokensByUserVariables`:
const listActiveRefreshTokensByUserVars: ListActiveRefreshTokensByUserVariables = {
  userId: ..., 
};

// Call the `listActiveRefreshTokensByUserRef()` function to get a reference to the query.
const ref = listActiveRefreshTokensByUserRef(listActiveRefreshTokensByUserVars);
// Variables can be defined inline as well.
const ref = listActiveRefreshTokensByUserRef({ userId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listActiveRefreshTokensByUserRef(dataConnect, listActiveRefreshTokensByUserVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.refreshTokens);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.refreshTokens);
});
```

## GetOrganizationById
You can execute the `GetOrganizationById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getOrganizationById(vars: GetOrganizationByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationByIdData, GetOrganizationByIdVariables>;

interface GetOrganizationByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrganizationByIdVariables): QueryRef<GetOrganizationByIdData, GetOrganizationByIdVariables>;
}
export const getOrganizationByIdRef: GetOrganizationByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getOrganizationById(dc: DataConnect, vars: GetOrganizationByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationByIdData, GetOrganizationByIdVariables>;

interface GetOrganizationByIdRef {
  ...
  (dc: DataConnect, vars: GetOrganizationByIdVariables): QueryRef<GetOrganizationByIdData, GetOrganizationByIdVariables>;
}
export const getOrganizationByIdRef: GetOrganizationByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getOrganizationByIdRef:
```typescript
const name = getOrganizationByIdRef.operationName;
console.log(name);
```

### Variables
The `GetOrganizationById` query requires an argument of type `GetOrganizationByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetOrganizationByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetOrganizationById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetOrganizationByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetOrganizationByIdData {
  organization?: {
    id: UUIDString;
    name: string;
    slug: string;
    description?: string | null;
    logoUrl?: string | null;
    logoStorageKey?: string | null;
    ownerId: UUIDString;
    settings: unknown;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Organization_Key;
}
```
### Using `GetOrganizationById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getOrganizationById, GetOrganizationByIdVariables } from '@strata/dataconnect-web';

// The `GetOrganizationById` query requires an argument of type `GetOrganizationByIdVariables`:
const getOrganizationByIdVars: GetOrganizationByIdVariables = {
  id: ..., 
};

// Call the `getOrganizationById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getOrganizationById(getOrganizationByIdVars);
// Variables can be defined inline as well.
const { data } = await getOrganizationById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getOrganizationById(dataConnect, getOrganizationByIdVars);

console.log(data.organization);

// Or, you can use the `Promise` API.
getOrganizationById(getOrganizationByIdVars).then((response) => {
  const data = response.data;
  console.log(data.organization);
});
```

### Using `GetOrganizationById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getOrganizationByIdRef, GetOrganizationByIdVariables } from '@strata/dataconnect-web';

// The `GetOrganizationById` query requires an argument of type `GetOrganizationByIdVariables`:
const getOrganizationByIdVars: GetOrganizationByIdVariables = {
  id: ..., 
};

// Call the `getOrganizationByIdRef()` function to get a reference to the query.
const ref = getOrganizationByIdRef(getOrganizationByIdVars);
// Variables can be defined inline as well.
const ref = getOrganizationByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getOrganizationByIdRef(dataConnect, getOrganizationByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.organization);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.organization);
});
```

## GetOrganizationBySlug
You can execute the `GetOrganizationBySlug` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getOrganizationBySlug(vars: GetOrganizationBySlugVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationBySlugData, GetOrganizationBySlugVariables>;

interface GetOrganizationBySlugRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrganizationBySlugVariables): QueryRef<GetOrganizationBySlugData, GetOrganizationBySlugVariables>;
}
export const getOrganizationBySlugRef: GetOrganizationBySlugRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getOrganizationBySlug(dc: DataConnect, vars: GetOrganizationBySlugVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationBySlugData, GetOrganizationBySlugVariables>;

interface GetOrganizationBySlugRef {
  ...
  (dc: DataConnect, vars: GetOrganizationBySlugVariables): QueryRef<GetOrganizationBySlugData, GetOrganizationBySlugVariables>;
}
export const getOrganizationBySlugRef: GetOrganizationBySlugRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getOrganizationBySlugRef:
```typescript
const name = getOrganizationBySlugRef.operationName;
console.log(name);
```

### Variables
The `GetOrganizationBySlug` query requires an argument of type `GetOrganizationBySlugVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetOrganizationBySlugVariables {
  slug: string;
}
```
### Return Type
Recall that executing the `GetOrganizationBySlug` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetOrganizationBySlugData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetOrganizationBySlugData {
  organizations: ({
    id: UUIDString;
    slug: string;
  } & Organization_Key)[];
}
```
### Using `GetOrganizationBySlug`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getOrganizationBySlug, GetOrganizationBySlugVariables } from '@strata/dataconnect-web';

// The `GetOrganizationBySlug` query requires an argument of type `GetOrganizationBySlugVariables`:
const getOrganizationBySlugVars: GetOrganizationBySlugVariables = {
  slug: ..., 
};

// Call the `getOrganizationBySlug()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getOrganizationBySlug(getOrganizationBySlugVars);
// Variables can be defined inline as well.
const { data } = await getOrganizationBySlug({ slug: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getOrganizationBySlug(dataConnect, getOrganizationBySlugVars);

console.log(data.organizations);

// Or, you can use the `Promise` API.
getOrganizationBySlug(getOrganizationBySlugVars).then((response) => {
  const data = response.data;
  console.log(data.organizations);
});
```

### Using `GetOrganizationBySlug`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getOrganizationBySlugRef, GetOrganizationBySlugVariables } from '@strata/dataconnect-web';

// The `GetOrganizationBySlug` query requires an argument of type `GetOrganizationBySlugVariables`:
const getOrganizationBySlugVars: GetOrganizationBySlugVariables = {
  slug: ..., 
};

// Call the `getOrganizationBySlugRef()` function to get a reference to the query.
const ref = getOrganizationBySlugRef(getOrganizationBySlugVars);
// Variables can be defined inline as well.
const ref = getOrganizationBySlugRef({ slug: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getOrganizationBySlugRef(dataConnect, getOrganizationBySlugVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.organizations);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.organizations);
});
```

## ListActiveOrganizations
You can execute the `ListActiveOrganizations` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listActiveOrganizations(options?: ExecuteQueryOptions): QueryPromise<ListActiveOrganizationsData, undefined>;

interface ListActiveOrganizationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListActiveOrganizationsData, undefined>;
}
export const listActiveOrganizationsRef: ListActiveOrganizationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listActiveOrganizations(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListActiveOrganizationsData, undefined>;

interface ListActiveOrganizationsRef {
  ...
  (dc: DataConnect): QueryRef<ListActiveOrganizationsData, undefined>;
}
export const listActiveOrganizationsRef: ListActiveOrganizationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listActiveOrganizationsRef:
```typescript
const name = listActiveOrganizationsRef.operationName;
console.log(name);
```

### Variables
The `ListActiveOrganizations` query has no variables.
### Return Type
Recall that executing the `ListActiveOrganizations` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListActiveOrganizationsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListActiveOrganizationsData {
  organizations: ({
    id: UUIDString;
    name: string;
    slug: string;
    description?: string | null;
    logoUrl?: string | null;
    ownerId: UUIDString;
    settings: unknown;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Organization_Key)[];
}
```
### Using `ListActiveOrganizations`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listActiveOrganizations } from '@strata/dataconnect-web';


// Call the `listActiveOrganizations()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listActiveOrganizations();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listActiveOrganizations(dataConnect);

console.log(data.organizations);

// Or, you can use the `Promise` API.
listActiveOrganizations().then((response) => {
  const data = response.data;
  console.log(data.organizations);
});
```

### Using `ListActiveOrganizations`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listActiveOrganizationsRef } from '@strata/dataconnect-web';


// Call the `listActiveOrganizationsRef()` function to get a reference to the query.
const ref = listActiveOrganizationsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listActiveOrganizationsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.organizations);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.organizations);
});
```

## ListOrganizationMembersByUser
You can execute the `ListOrganizationMembersByUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listOrganizationMembersByUser(vars: ListOrganizationMembersByUserVariables, options?: ExecuteQueryOptions): QueryPromise<ListOrganizationMembersByUserData, ListOrganizationMembersByUserVariables>;

interface ListOrganizationMembersByUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListOrganizationMembersByUserVariables): QueryRef<ListOrganizationMembersByUserData, ListOrganizationMembersByUserVariables>;
}
export const listOrganizationMembersByUserRef: ListOrganizationMembersByUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listOrganizationMembersByUser(dc: DataConnect, vars: ListOrganizationMembersByUserVariables, options?: ExecuteQueryOptions): QueryPromise<ListOrganizationMembersByUserData, ListOrganizationMembersByUserVariables>;

interface ListOrganizationMembersByUserRef {
  ...
  (dc: DataConnect, vars: ListOrganizationMembersByUserVariables): QueryRef<ListOrganizationMembersByUserData, ListOrganizationMembersByUserVariables>;
}
export const listOrganizationMembersByUserRef: ListOrganizationMembersByUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listOrganizationMembersByUserRef:
```typescript
const name = listOrganizationMembersByUserRef.operationName;
console.log(name);
```

### Variables
The `ListOrganizationMembersByUser` query requires an argument of type `ListOrganizationMembersByUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListOrganizationMembersByUserVariables {
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `ListOrganizationMembersByUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListOrganizationMembersByUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListOrganizationMembersByUserData {
  organizationMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    userId: UUIDString;
    role: OrgRole;
    status: MemberStatus;
    invitedById?: UUIDString | null;
    joinedAt: TimestampString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    organization: {
      id: UUIDString;
      name: string;
      slug: string;
      description?: string | null;
      logoUrl?: string | null;
      ownerId: UUIDString;
      settings: unknown;
      deletedAt?: TimestampString | null;
      createdAt: TimestampString;
      updatedAt: TimestampString;
    } & Organization_Key;
  } & OrganizationMember_Key)[];
}
```
### Using `ListOrganizationMembersByUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listOrganizationMembersByUser, ListOrganizationMembersByUserVariables } from '@strata/dataconnect-web';

// The `ListOrganizationMembersByUser` query requires an argument of type `ListOrganizationMembersByUserVariables`:
const listOrganizationMembersByUserVars: ListOrganizationMembersByUserVariables = {
  userId: ..., 
};

// Call the `listOrganizationMembersByUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listOrganizationMembersByUser(listOrganizationMembersByUserVars);
// Variables can be defined inline as well.
const { data } = await listOrganizationMembersByUser({ userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listOrganizationMembersByUser(dataConnect, listOrganizationMembersByUserVars);

console.log(data.organizationMembers);

// Or, you can use the `Promise` API.
listOrganizationMembersByUser(listOrganizationMembersByUserVars).then((response) => {
  const data = response.data;
  console.log(data.organizationMembers);
});
```

### Using `ListOrganizationMembersByUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listOrganizationMembersByUserRef, ListOrganizationMembersByUserVariables } from '@strata/dataconnect-web';

// The `ListOrganizationMembersByUser` query requires an argument of type `ListOrganizationMembersByUserVariables`:
const listOrganizationMembersByUserVars: ListOrganizationMembersByUserVariables = {
  userId: ..., 
};

// Call the `listOrganizationMembersByUserRef()` function to get a reference to the query.
const ref = listOrganizationMembersByUserRef(listOrganizationMembersByUserVars);
// Variables can be defined inline as well.
const ref = listOrganizationMembersByUserRef({ userId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listOrganizationMembersByUserRef(dataConnect, listOrganizationMembersByUserVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.organizationMembers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.organizationMembers);
});
```

## ListOrganizationMembersByOrg
You can execute the `ListOrganizationMembersByOrg` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listOrganizationMembersByOrg(vars: ListOrganizationMembersByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListOrganizationMembersByOrgData, ListOrganizationMembersByOrgVariables>;

interface ListOrganizationMembersByOrgRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListOrganizationMembersByOrgVariables): QueryRef<ListOrganizationMembersByOrgData, ListOrganizationMembersByOrgVariables>;
}
export const listOrganizationMembersByOrgRef: ListOrganizationMembersByOrgRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listOrganizationMembersByOrg(dc: DataConnect, vars: ListOrganizationMembersByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListOrganizationMembersByOrgData, ListOrganizationMembersByOrgVariables>;

interface ListOrganizationMembersByOrgRef {
  ...
  (dc: DataConnect, vars: ListOrganizationMembersByOrgVariables): QueryRef<ListOrganizationMembersByOrgData, ListOrganizationMembersByOrgVariables>;
}
export const listOrganizationMembersByOrgRef: ListOrganizationMembersByOrgRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listOrganizationMembersByOrgRef:
```typescript
const name = listOrganizationMembersByOrgRef.operationName;
console.log(name);
```

### Variables
The `ListOrganizationMembersByOrg` query requires an argument of type `ListOrganizationMembersByOrgVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListOrganizationMembersByOrgVariables {
  organizationId: UUIDString;
}
```
### Return Type
Recall that executing the `ListOrganizationMembersByOrg` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListOrganizationMembersByOrgData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListOrganizationMembersByOrgData {
  organizationMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    userId: UUIDString;
    role: OrgRole;
    status: MemberStatus;
    invitedById?: UUIDString | null;
    joinedAt: TimestampString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & OrganizationMember_Key)[];
}
```
### Using `ListOrganizationMembersByOrg`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listOrganizationMembersByOrg, ListOrganizationMembersByOrgVariables } from '@strata/dataconnect-web';

// The `ListOrganizationMembersByOrg` query requires an argument of type `ListOrganizationMembersByOrgVariables`:
const listOrganizationMembersByOrgVars: ListOrganizationMembersByOrgVariables = {
  organizationId: ..., 
};

// Call the `listOrganizationMembersByOrg()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listOrganizationMembersByOrg(listOrganizationMembersByOrgVars);
// Variables can be defined inline as well.
const { data } = await listOrganizationMembersByOrg({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listOrganizationMembersByOrg(dataConnect, listOrganizationMembersByOrgVars);

console.log(data.organizationMembers);

// Or, you can use the `Promise` API.
listOrganizationMembersByOrg(listOrganizationMembersByOrgVars).then((response) => {
  const data = response.data;
  console.log(data.organizationMembers);
});
```

### Using `ListOrganizationMembersByOrg`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listOrganizationMembersByOrgRef, ListOrganizationMembersByOrgVariables } from '@strata/dataconnect-web';

// The `ListOrganizationMembersByOrg` query requires an argument of type `ListOrganizationMembersByOrgVariables`:
const listOrganizationMembersByOrgVars: ListOrganizationMembersByOrgVariables = {
  organizationId: ..., 
};

// Call the `listOrganizationMembersByOrgRef()` function to get a reference to the query.
const ref = listOrganizationMembersByOrgRef(listOrganizationMembersByOrgVars);
// Variables can be defined inline as well.
const ref = listOrganizationMembersByOrgRef({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listOrganizationMembersByOrgRef(dataConnect, listOrganizationMembersByOrgVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.organizationMembers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.organizationMembers);
});
```

## GetOrganizationMemberById
You can execute the `GetOrganizationMemberById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getOrganizationMemberById(vars: GetOrganizationMemberByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationMemberByIdData, GetOrganizationMemberByIdVariables>;

interface GetOrganizationMemberByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrganizationMemberByIdVariables): QueryRef<GetOrganizationMemberByIdData, GetOrganizationMemberByIdVariables>;
}
export const getOrganizationMemberByIdRef: GetOrganizationMemberByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getOrganizationMemberById(dc: DataConnect, vars: GetOrganizationMemberByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationMemberByIdData, GetOrganizationMemberByIdVariables>;

interface GetOrganizationMemberByIdRef {
  ...
  (dc: DataConnect, vars: GetOrganizationMemberByIdVariables): QueryRef<GetOrganizationMemberByIdData, GetOrganizationMemberByIdVariables>;
}
export const getOrganizationMemberByIdRef: GetOrganizationMemberByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getOrganizationMemberByIdRef:
```typescript
const name = getOrganizationMemberByIdRef.operationName;
console.log(name);
```

### Variables
The `GetOrganizationMemberById` query requires an argument of type `GetOrganizationMemberByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetOrganizationMemberByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetOrganizationMemberById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetOrganizationMemberByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetOrganizationMemberByIdData {
  organizationMember?: {
    id: UUIDString;
    organizationId: UUIDString;
    userId: UUIDString;
    role: OrgRole;
    status: MemberStatus;
    invitedById?: UUIDString | null;
    joinedAt: TimestampString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & OrganizationMember_Key;
}
```
### Using `GetOrganizationMemberById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getOrganizationMemberById, GetOrganizationMemberByIdVariables } from '@strata/dataconnect-web';

// The `GetOrganizationMemberById` query requires an argument of type `GetOrganizationMemberByIdVariables`:
const getOrganizationMemberByIdVars: GetOrganizationMemberByIdVariables = {
  id: ..., 
};

// Call the `getOrganizationMemberById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getOrganizationMemberById(getOrganizationMemberByIdVars);
// Variables can be defined inline as well.
const { data } = await getOrganizationMemberById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getOrganizationMemberById(dataConnect, getOrganizationMemberByIdVars);

console.log(data.organizationMember);

// Or, you can use the `Promise` API.
getOrganizationMemberById(getOrganizationMemberByIdVars).then((response) => {
  const data = response.data;
  console.log(data.organizationMember);
});
```

### Using `GetOrganizationMemberById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getOrganizationMemberByIdRef, GetOrganizationMemberByIdVariables } from '@strata/dataconnect-web';

// The `GetOrganizationMemberById` query requires an argument of type `GetOrganizationMemberByIdVariables`:
const getOrganizationMemberByIdVars: GetOrganizationMemberByIdVariables = {
  id: ..., 
};

// Call the `getOrganizationMemberByIdRef()` function to get a reference to the query.
const ref = getOrganizationMemberByIdRef(getOrganizationMemberByIdVars);
// Variables can be defined inline as well.
const ref = getOrganizationMemberByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getOrganizationMemberByIdRef(dataConnect, getOrganizationMemberByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.organizationMember);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.organizationMember);
});
```

## GetOrganizationMemberByOrgAndUser
You can execute the `GetOrganizationMemberByOrgAndUser` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getOrganizationMemberByOrgAndUser(vars: GetOrganizationMemberByOrgAndUserVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationMemberByOrgAndUserData, GetOrganizationMemberByOrgAndUserVariables>;

interface GetOrganizationMemberByOrgAndUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetOrganizationMemberByOrgAndUserVariables): QueryRef<GetOrganizationMemberByOrgAndUserData, GetOrganizationMemberByOrgAndUserVariables>;
}
export const getOrganizationMemberByOrgAndUserRef: GetOrganizationMemberByOrgAndUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getOrganizationMemberByOrgAndUser(dc: DataConnect, vars: GetOrganizationMemberByOrgAndUserVariables, options?: ExecuteQueryOptions): QueryPromise<GetOrganizationMemberByOrgAndUserData, GetOrganizationMemberByOrgAndUserVariables>;

interface GetOrganizationMemberByOrgAndUserRef {
  ...
  (dc: DataConnect, vars: GetOrganizationMemberByOrgAndUserVariables): QueryRef<GetOrganizationMemberByOrgAndUserData, GetOrganizationMemberByOrgAndUserVariables>;
}
export const getOrganizationMemberByOrgAndUserRef: GetOrganizationMemberByOrgAndUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getOrganizationMemberByOrgAndUserRef:
```typescript
const name = getOrganizationMemberByOrgAndUserRef.operationName;
console.log(name);
```

### Variables
The `GetOrganizationMemberByOrgAndUser` query requires an argument of type `GetOrganizationMemberByOrgAndUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetOrganizationMemberByOrgAndUserVariables {
  organizationId: UUIDString;
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `GetOrganizationMemberByOrgAndUser` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetOrganizationMemberByOrgAndUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetOrganizationMemberByOrgAndUserData {
  organizationMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    userId: UUIDString;
    role: OrgRole;
    status: MemberStatus;
    invitedById?: UUIDString | null;
    joinedAt: TimestampString;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & OrganizationMember_Key)[];
}
```
### Using `GetOrganizationMemberByOrgAndUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getOrganizationMemberByOrgAndUser, GetOrganizationMemberByOrgAndUserVariables } from '@strata/dataconnect-web';

// The `GetOrganizationMemberByOrgAndUser` query requires an argument of type `GetOrganizationMemberByOrgAndUserVariables`:
const getOrganizationMemberByOrgAndUserVars: GetOrganizationMemberByOrgAndUserVariables = {
  organizationId: ..., 
  userId: ..., 
};

// Call the `getOrganizationMemberByOrgAndUser()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getOrganizationMemberByOrgAndUser(getOrganizationMemberByOrgAndUserVars);
// Variables can be defined inline as well.
const { data } = await getOrganizationMemberByOrgAndUser({ organizationId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getOrganizationMemberByOrgAndUser(dataConnect, getOrganizationMemberByOrgAndUserVars);

console.log(data.organizationMembers);

// Or, you can use the `Promise` API.
getOrganizationMemberByOrgAndUser(getOrganizationMemberByOrgAndUserVars).then((response) => {
  const data = response.data;
  console.log(data.organizationMembers);
});
```

### Using `GetOrganizationMemberByOrgAndUser`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getOrganizationMemberByOrgAndUserRef, GetOrganizationMemberByOrgAndUserVariables } from '@strata/dataconnect-web';

// The `GetOrganizationMemberByOrgAndUser` query requires an argument of type `GetOrganizationMemberByOrgAndUserVariables`:
const getOrganizationMemberByOrgAndUserVars: GetOrganizationMemberByOrgAndUserVariables = {
  organizationId: ..., 
  userId: ..., 
};

// Call the `getOrganizationMemberByOrgAndUserRef()` function to get a reference to the query.
const ref = getOrganizationMemberByOrgAndUserRef(getOrganizationMemberByOrgAndUserVars);
// Variables can be defined inline as well.
const ref = getOrganizationMemberByOrgAndUserRef({ organizationId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getOrganizationMemberByOrgAndUserRef(dataConnect, getOrganizationMemberByOrgAndUserVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.organizationMembers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.organizationMembers);
});
```

## ListInvitationsByOrg
You can execute the `ListInvitationsByOrg` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listInvitationsByOrg(vars: ListInvitationsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListInvitationsByOrgData, ListInvitationsByOrgVariables>;

interface ListInvitationsByOrgRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListInvitationsByOrgVariables): QueryRef<ListInvitationsByOrgData, ListInvitationsByOrgVariables>;
}
export const listInvitationsByOrgRef: ListInvitationsByOrgRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listInvitationsByOrg(dc: DataConnect, vars: ListInvitationsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListInvitationsByOrgData, ListInvitationsByOrgVariables>;

interface ListInvitationsByOrgRef {
  ...
  (dc: DataConnect, vars: ListInvitationsByOrgVariables): QueryRef<ListInvitationsByOrgData, ListInvitationsByOrgVariables>;
}
export const listInvitationsByOrgRef: ListInvitationsByOrgRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listInvitationsByOrgRef:
```typescript
const name = listInvitationsByOrgRef.operationName;
console.log(name);
```

### Variables
The `ListInvitationsByOrg` query requires an argument of type `ListInvitationsByOrgVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListInvitationsByOrgVariables {
  organizationId: UUIDString;
}
```
### Return Type
Recall that executing the `ListInvitationsByOrg` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListInvitationsByOrgData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListInvitationsByOrgData {
  invitations: ({
    id: UUIDString;
    organizationId: UUIDString;
    email: string;
    role: OrgRole;
    projectIds?: UUIDString[] | null;
    invitedById: UUIDString;
    status: InvitationStatus;
    expiresAt: TimestampString;
    acceptedAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Invitation_Key)[];
}
```
### Using `ListInvitationsByOrg`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listInvitationsByOrg, ListInvitationsByOrgVariables } from '@strata/dataconnect-web';

// The `ListInvitationsByOrg` query requires an argument of type `ListInvitationsByOrgVariables`:
const listInvitationsByOrgVars: ListInvitationsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listInvitationsByOrg()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listInvitationsByOrg(listInvitationsByOrgVars);
// Variables can be defined inline as well.
const { data } = await listInvitationsByOrg({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listInvitationsByOrg(dataConnect, listInvitationsByOrgVars);

console.log(data.invitations);

// Or, you can use the `Promise` API.
listInvitationsByOrg(listInvitationsByOrgVars).then((response) => {
  const data = response.data;
  console.log(data.invitations);
});
```

### Using `ListInvitationsByOrg`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listInvitationsByOrgRef, ListInvitationsByOrgVariables } from '@strata/dataconnect-web';

// The `ListInvitationsByOrg` query requires an argument of type `ListInvitationsByOrgVariables`:
const listInvitationsByOrgVars: ListInvitationsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listInvitationsByOrgRef()` function to get a reference to the query.
const ref = listInvitationsByOrgRef(listInvitationsByOrgVars);
// Variables can be defined inline as well.
const ref = listInvitationsByOrgRef({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listInvitationsByOrgRef(dataConnect, listInvitationsByOrgVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.invitations);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.invitations);
});
```

## GetInvitationById
You can execute the `GetInvitationById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getInvitationById(vars: GetInvitationByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetInvitationByIdData, GetInvitationByIdVariables>;

interface GetInvitationByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetInvitationByIdVariables): QueryRef<GetInvitationByIdData, GetInvitationByIdVariables>;
}
export const getInvitationByIdRef: GetInvitationByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getInvitationById(dc: DataConnect, vars: GetInvitationByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetInvitationByIdData, GetInvitationByIdVariables>;

interface GetInvitationByIdRef {
  ...
  (dc: DataConnect, vars: GetInvitationByIdVariables): QueryRef<GetInvitationByIdData, GetInvitationByIdVariables>;
}
export const getInvitationByIdRef: GetInvitationByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getInvitationByIdRef:
```typescript
const name = getInvitationByIdRef.operationName;
console.log(name);
```

### Variables
The `GetInvitationById` query requires an argument of type `GetInvitationByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetInvitationByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetInvitationById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetInvitationByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetInvitationByIdData {
  invitation?: {
    id: UUIDString;
    organizationId: UUIDString;
    email: string;
    role: OrgRole;
    projectIds?: UUIDString[] | null;
    invitedById: UUIDString;
    status: InvitationStatus;
    expiresAt: TimestampString;
    acceptedAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Invitation_Key;
}
```
### Using `GetInvitationById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getInvitationById, GetInvitationByIdVariables } from '@strata/dataconnect-web';

// The `GetInvitationById` query requires an argument of type `GetInvitationByIdVariables`:
const getInvitationByIdVars: GetInvitationByIdVariables = {
  id: ..., 
};

// Call the `getInvitationById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getInvitationById(getInvitationByIdVars);
// Variables can be defined inline as well.
const { data } = await getInvitationById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getInvitationById(dataConnect, getInvitationByIdVars);

console.log(data.invitation);

// Or, you can use the `Promise` API.
getInvitationById(getInvitationByIdVars).then((response) => {
  const data = response.data;
  console.log(data.invitation);
});
```

### Using `GetInvitationById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getInvitationByIdRef, GetInvitationByIdVariables } from '@strata/dataconnect-web';

// The `GetInvitationById` query requires an argument of type `GetInvitationByIdVariables`:
const getInvitationByIdVars: GetInvitationByIdVariables = {
  id: ..., 
};

// Call the `getInvitationByIdRef()` function to get a reference to the query.
const ref = getInvitationByIdRef(getInvitationByIdVars);
// Variables can be defined inline as well.
const ref = getInvitationByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getInvitationByIdRef(dataConnect, getInvitationByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.invitation);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.invitation);
});
```

## GetInvitationByTokenHash
You can execute the `GetInvitationByTokenHash` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getInvitationByTokenHash(vars: GetInvitationByTokenHashVariables, options?: ExecuteQueryOptions): QueryPromise<GetInvitationByTokenHashData, GetInvitationByTokenHashVariables>;

interface GetInvitationByTokenHashRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetInvitationByTokenHashVariables): QueryRef<GetInvitationByTokenHashData, GetInvitationByTokenHashVariables>;
}
export const getInvitationByTokenHashRef: GetInvitationByTokenHashRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getInvitationByTokenHash(dc: DataConnect, vars: GetInvitationByTokenHashVariables, options?: ExecuteQueryOptions): QueryPromise<GetInvitationByTokenHashData, GetInvitationByTokenHashVariables>;

interface GetInvitationByTokenHashRef {
  ...
  (dc: DataConnect, vars: GetInvitationByTokenHashVariables): QueryRef<GetInvitationByTokenHashData, GetInvitationByTokenHashVariables>;
}
export const getInvitationByTokenHashRef: GetInvitationByTokenHashRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getInvitationByTokenHashRef:
```typescript
const name = getInvitationByTokenHashRef.operationName;
console.log(name);
```

### Variables
The `GetInvitationByTokenHash` query requires an argument of type `GetInvitationByTokenHashVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetInvitationByTokenHashVariables {
  tokenHash: string;
}
```
### Return Type
Recall that executing the `GetInvitationByTokenHash` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetInvitationByTokenHashData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetInvitationByTokenHashData {
  invitations: ({
    id: UUIDString;
    organizationId: UUIDString;
    email: string;
    role: OrgRole;
    projectIds?: UUIDString[] | null;
    invitedById: UUIDString;
    status: InvitationStatus;
    expiresAt: TimestampString;
    acceptedAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Invitation_Key)[];
}
```
### Using `GetInvitationByTokenHash`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getInvitationByTokenHash, GetInvitationByTokenHashVariables } from '@strata/dataconnect-web';

// The `GetInvitationByTokenHash` query requires an argument of type `GetInvitationByTokenHashVariables`:
const getInvitationByTokenHashVars: GetInvitationByTokenHashVariables = {
  tokenHash: ..., 
};

// Call the `getInvitationByTokenHash()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getInvitationByTokenHash(getInvitationByTokenHashVars);
// Variables can be defined inline as well.
const { data } = await getInvitationByTokenHash({ tokenHash: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getInvitationByTokenHash(dataConnect, getInvitationByTokenHashVars);

console.log(data.invitations);

// Or, you can use the `Promise` API.
getInvitationByTokenHash(getInvitationByTokenHashVars).then((response) => {
  const data = response.data;
  console.log(data.invitations);
});
```

### Using `GetInvitationByTokenHash`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getInvitationByTokenHashRef, GetInvitationByTokenHashVariables } from '@strata/dataconnect-web';

// The `GetInvitationByTokenHash` query requires an argument of type `GetInvitationByTokenHashVariables`:
const getInvitationByTokenHashVars: GetInvitationByTokenHashVariables = {
  tokenHash: ..., 
};

// Call the `getInvitationByTokenHashRef()` function to get a reference to the query.
const ref = getInvitationByTokenHashRef(getInvitationByTokenHashVars);
// Variables can be defined inline as well.
const ref = getInvitationByTokenHashRef({ tokenHash: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getInvitationByTokenHashRef(dataConnect, getInvitationByTokenHashVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.invitations);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.invitations);
});
```

## GetPendingInvitation
You can execute the `GetPendingInvitation` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getPendingInvitation(vars: GetPendingInvitationVariables, options?: ExecuteQueryOptions): QueryPromise<GetPendingInvitationData, GetPendingInvitationVariables>;

interface GetPendingInvitationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetPendingInvitationVariables): QueryRef<GetPendingInvitationData, GetPendingInvitationVariables>;
}
export const getPendingInvitationRef: GetPendingInvitationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getPendingInvitation(dc: DataConnect, vars: GetPendingInvitationVariables, options?: ExecuteQueryOptions): QueryPromise<GetPendingInvitationData, GetPendingInvitationVariables>;

interface GetPendingInvitationRef {
  ...
  (dc: DataConnect, vars: GetPendingInvitationVariables): QueryRef<GetPendingInvitationData, GetPendingInvitationVariables>;
}
export const getPendingInvitationRef: GetPendingInvitationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getPendingInvitationRef:
```typescript
const name = getPendingInvitationRef.operationName;
console.log(name);
```

### Variables
The `GetPendingInvitation` query requires an argument of type `GetPendingInvitationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetPendingInvitationVariables {
  organizationId: UUIDString;
  email: string;
}
```
### Return Type
Recall that executing the `GetPendingInvitation` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetPendingInvitationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetPendingInvitationData {
  invitations: ({
    id: UUIDString;
  } & Invitation_Key)[];
}
```
### Using `GetPendingInvitation`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getPendingInvitation, GetPendingInvitationVariables } from '@strata/dataconnect-web';

// The `GetPendingInvitation` query requires an argument of type `GetPendingInvitationVariables`:
const getPendingInvitationVars: GetPendingInvitationVariables = {
  organizationId: ..., 
  email: ..., 
};

// Call the `getPendingInvitation()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getPendingInvitation(getPendingInvitationVars);
// Variables can be defined inline as well.
const { data } = await getPendingInvitation({ organizationId: ..., email: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getPendingInvitation(dataConnect, getPendingInvitationVars);

console.log(data.invitations);

// Or, you can use the `Promise` API.
getPendingInvitation(getPendingInvitationVars).then((response) => {
  const data = response.data;
  console.log(data.invitations);
});
```

### Using `GetPendingInvitation`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getPendingInvitationRef, GetPendingInvitationVariables } from '@strata/dataconnect-web';

// The `GetPendingInvitation` query requires an argument of type `GetPendingInvitationVariables`:
const getPendingInvitationVars: GetPendingInvitationVariables = {
  organizationId: ..., 
  email: ..., 
};

// Call the `getPendingInvitationRef()` function to get a reference to the query.
const ref = getPendingInvitationRef(getPendingInvitationVars);
// Variables can be defined inline as well.
const ref = getPendingInvitationRef({ organizationId: ..., email: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getPendingInvitationRef(dataConnect, getPendingInvitationVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.invitations);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.invitations);
});
```

## ListTeamsByOrg
You can execute the `ListTeamsByOrg` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTeamsByOrg(vars: ListTeamsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamsByOrgData, ListTeamsByOrgVariables>;

interface ListTeamsByOrgRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTeamsByOrgVariables): QueryRef<ListTeamsByOrgData, ListTeamsByOrgVariables>;
}
export const listTeamsByOrgRef: ListTeamsByOrgRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTeamsByOrg(dc: DataConnect, vars: ListTeamsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamsByOrgData, ListTeamsByOrgVariables>;

interface ListTeamsByOrgRef {
  ...
  (dc: DataConnect, vars: ListTeamsByOrgVariables): QueryRef<ListTeamsByOrgData, ListTeamsByOrgVariables>;
}
export const listTeamsByOrgRef: ListTeamsByOrgRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTeamsByOrgRef:
```typescript
const name = listTeamsByOrgRef.operationName;
console.log(name);
```

### Variables
The `ListTeamsByOrg` query requires an argument of type `ListTeamsByOrgVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListTeamsByOrgVariables {
  organizationId: UUIDString;
}
```
### Return Type
Recall that executing the `ListTeamsByOrg` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTeamsByOrgData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTeamsByOrgData {
  teams: ({
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    description?: string | null;
    color: string;
    leaderId?: UUIDString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Team_Key)[];
}
```
### Using `ListTeamsByOrg`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTeamsByOrg, ListTeamsByOrgVariables } from '@strata/dataconnect-web';

// The `ListTeamsByOrg` query requires an argument of type `ListTeamsByOrgVariables`:
const listTeamsByOrgVars: ListTeamsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listTeamsByOrg()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTeamsByOrg(listTeamsByOrgVars);
// Variables can be defined inline as well.
const { data } = await listTeamsByOrg({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTeamsByOrg(dataConnect, listTeamsByOrgVars);

console.log(data.teams);

// Or, you can use the `Promise` API.
listTeamsByOrg(listTeamsByOrgVars).then((response) => {
  const data = response.data;
  console.log(data.teams);
});
```

### Using `ListTeamsByOrg`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTeamsByOrgRef, ListTeamsByOrgVariables } from '@strata/dataconnect-web';

// The `ListTeamsByOrg` query requires an argument of type `ListTeamsByOrgVariables`:
const listTeamsByOrgVars: ListTeamsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listTeamsByOrgRef()` function to get a reference to the query.
const ref = listTeamsByOrgRef(listTeamsByOrgVars);
// Variables can be defined inline as well.
const ref = listTeamsByOrgRef({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTeamsByOrgRef(dataConnect, listTeamsByOrgVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.teams);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.teams);
});
```

## GetTeamByOrgAndName
You can execute the `GetTeamByOrgAndName` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getTeamByOrgAndName(vars: GetTeamByOrgAndNameVariables, options?: ExecuteQueryOptions): QueryPromise<GetTeamByOrgAndNameData, GetTeamByOrgAndNameVariables>;

interface GetTeamByOrgAndNameRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTeamByOrgAndNameVariables): QueryRef<GetTeamByOrgAndNameData, GetTeamByOrgAndNameVariables>;
}
export const getTeamByOrgAndNameRef: GetTeamByOrgAndNameRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getTeamByOrgAndName(dc: DataConnect, vars: GetTeamByOrgAndNameVariables, options?: ExecuteQueryOptions): QueryPromise<GetTeamByOrgAndNameData, GetTeamByOrgAndNameVariables>;

interface GetTeamByOrgAndNameRef {
  ...
  (dc: DataConnect, vars: GetTeamByOrgAndNameVariables): QueryRef<GetTeamByOrgAndNameData, GetTeamByOrgAndNameVariables>;
}
export const getTeamByOrgAndNameRef: GetTeamByOrgAndNameRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getTeamByOrgAndNameRef:
```typescript
const name = getTeamByOrgAndNameRef.operationName;
console.log(name);
```

### Variables
The `GetTeamByOrgAndName` query requires an argument of type `GetTeamByOrgAndNameVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetTeamByOrgAndNameVariables {
  organizationId: UUIDString;
  name: string;
}
```
### Return Type
Recall that executing the `GetTeamByOrgAndName` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetTeamByOrgAndNameData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetTeamByOrgAndNameData {
  teams: ({
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    description?: string | null;
    color: string;
    leaderId?: UUIDString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Team_Key)[];
}
```
### Using `GetTeamByOrgAndName`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getTeamByOrgAndName, GetTeamByOrgAndNameVariables } from '@strata/dataconnect-web';

// The `GetTeamByOrgAndName` query requires an argument of type `GetTeamByOrgAndNameVariables`:
const getTeamByOrgAndNameVars: GetTeamByOrgAndNameVariables = {
  organizationId: ..., 
  name: ..., 
};

// Call the `getTeamByOrgAndName()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getTeamByOrgAndName(getTeamByOrgAndNameVars);
// Variables can be defined inline as well.
const { data } = await getTeamByOrgAndName({ organizationId: ..., name: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getTeamByOrgAndName(dataConnect, getTeamByOrgAndNameVars);

console.log(data.teams);

// Or, you can use the `Promise` API.
getTeamByOrgAndName(getTeamByOrgAndNameVars).then((response) => {
  const data = response.data;
  console.log(data.teams);
});
```

### Using `GetTeamByOrgAndName`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getTeamByOrgAndNameRef, GetTeamByOrgAndNameVariables } from '@strata/dataconnect-web';

// The `GetTeamByOrgAndName` query requires an argument of type `GetTeamByOrgAndNameVariables`:
const getTeamByOrgAndNameVars: GetTeamByOrgAndNameVariables = {
  organizationId: ..., 
  name: ..., 
};

// Call the `getTeamByOrgAndNameRef()` function to get a reference to the query.
const ref = getTeamByOrgAndNameRef(getTeamByOrgAndNameVars);
// Variables can be defined inline as well.
const ref = getTeamByOrgAndNameRef({ organizationId: ..., name: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getTeamByOrgAndNameRef(dataConnect, getTeamByOrgAndNameVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.teams);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.teams);
});
```

## ListTeamsByIds
You can execute the `ListTeamsByIds` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTeamsByIds(vars: ListTeamsByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamsByIdsData, ListTeamsByIdsVariables>;

interface ListTeamsByIdsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTeamsByIdsVariables): QueryRef<ListTeamsByIdsData, ListTeamsByIdsVariables>;
}
export const listTeamsByIdsRef: ListTeamsByIdsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTeamsByIds(dc: DataConnect, vars: ListTeamsByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamsByIdsData, ListTeamsByIdsVariables>;

interface ListTeamsByIdsRef {
  ...
  (dc: DataConnect, vars: ListTeamsByIdsVariables): QueryRef<ListTeamsByIdsData, ListTeamsByIdsVariables>;
}
export const listTeamsByIdsRef: ListTeamsByIdsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTeamsByIdsRef:
```typescript
const name = listTeamsByIdsRef.operationName;
console.log(name);
```

### Variables
The `ListTeamsByIds` query requires an argument of type `ListTeamsByIdsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListTeamsByIdsVariables {
  ids: UUIDString[];
}
```
### Return Type
Recall that executing the `ListTeamsByIds` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTeamsByIdsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTeamsByIdsData {
  teams: ({
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    description?: string | null;
    color: string;
    leaderId?: UUIDString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Team_Key)[];
}
```
### Using `ListTeamsByIds`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTeamsByIds, ListTeamsByIdsVariables } from '@strata/dataconnect-web';

// The `ListTeamsByIds` query requires an argument of type `ListTeamsByIdsVariables`:
const listTeamsByIdsVars: ListTeamsByIdsVariables = {
  ids: ..., 
};

// Call the `listTeamsByIds()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTeamsByIds(listTeamsByIdsVars);
// Variables can be defined inline as well.
const { data } = await listTeamsByIds({ ids: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTeamsByIds(dataConnect, listTeamsByIdsVars);

console.log(data.teams);

// Or, you can use the `Promise` API.
listTeamsByIds(listTeamsByIdsVars).then((response) => {
  const data = response.data;
  console.log(data.teams);
});
```

### Using `ListTeamsByIds`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTeamsByIdsRef, ListTeamsByIdsVariables } from '@strata/dataconnect-web';

// The `ListTeamsByIds` query requires an argument of type `ListTeamsByIdsVariables`:
const listTeamsByIdsVars: ListTeamsByIdsVariables = {
  ids: ..., 
};

// Call the `listTeamsByIdsRef()` function to get a reference to the query.
const ref = listTeamsByIdsRef(listTeamsByIdsVars);
// Variables can be defined inline as well.
const ref = listTeamsByIdsRef({ ids: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTeamsByIdsRef(dataConnect, listTeamsByIdsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.teams);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.teams);
});
```

## GetTeamById
You can execute the `GetTeamById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getTeamById(vars: GetTeamByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTeamByIdData, GetTeamByIdVariables>;

interface GetTeamByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTeamByIdVariables): QueryRef<GetTeamByIdData, GetTeamByIdVariables>;
}
export const getTeamByIdRef: GetTeamByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getTeamById(dc: DataConnect, vars: GetTeamByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTeamByIdData, GetTeamByIdVariables>;

interface GetTeamByIdRef {
  ...
  (dc: DataConnect, vars: GetTeamByIdVariables): QueryRef<GetTeamByIdData, GetTeamByIdVariables>;
}
export const getTeamByIdRef: GetTeamByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getTeamByIdRef:
```typescript
const name = getTeamByIdRef.operationName;
console.log(name);
```

### Variables
The `GetTeamById` query requires an argument of type `GetTeamByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetTeamByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetTeamById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetTeamByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetTeamByIdData {
  team?: {
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    description?: string | null;
    color: string;
    leaderId?: UUIDString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Team_Key;
}
```
### Using `GetTeamById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getTeamById, GetTeamByIdVariables } from '@strata/dataconnect-web';

// The `GetTeamById` query requires an argument of type `GetTeamByIdVariables`:
const getTeamByIdVars: GetTeamByIdVariables = {
  id: ..., 
};

// Call the `getTeamById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getTeamById(getTeamByIdVars);
// Variables can be defined inline as well.
const { data } = await getTeamById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getTeamById(dataConnect, getTeamByIdVars);

console.log(data.team);

// Or, you can use the `Promise` API.
getTeamById(getTeamByIdVars).then((response) => {
  const data = response.data;
  console.log(data.team);
});
```

### Using `GetTeamById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getTeamByIdRef, GetTeamByIdVariables } from '@strata/dataconnect-web';

// The `GetTeamById` query requires an argument of type `GetTeamByIdVariables`:
const getTeamByIdVars: GetTeamByIdVariables = {
  id: ..., 
};

// Call the `getTeamByIdRef()` function to get a reference to the query.
const ref = getTeamByIdRef(getTeamByIdVars);
// Variables can be defined inline as well.
const ref = getTeamByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getTeamByIdRef(dataConnect, getTeamByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.team);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.team);
});
```

## ListTeamMembersByOrg
You can execute the `ListTeamMembersByOrg` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTeamMembersByOrg(vars: ListTeamMembersByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamMembersByOrgData, ListTeamMembersByOrgVariables>;

interface ListTeamMembersByOrgRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTeamMembersByOrgVariables): QueryRef<ListTeamMembersByOrgData, ListTeamMembersByOrgVariables>;
}
export const listTeamMembersByOrgRef: ListTeamMembersByOrgRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTeamMembersByOrg(dc: DataConnect, vars: ListTeamMembersByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamMembersByOrgData, ListTeamMembersByOrgVariables>;

interface ListTeamMembersByOrgRef {
  ...
  (dc: DataConnect, vars: ListTeamMembersByOrgVariables): QueryRef<ListTeamMembersByOrgData, ListTeamMembersByOrgVariables>;
}
export const listTeamMembersByOrgRef: ListTeamMembersByOrgRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTeamMembersByOrgRef:
```typescript
const name = listTeamMembersByOrgRef.operationName;
console.log(name);
```

### Variables
The `ListTeamMembersByOrg` query requires an argument of type `ListTeamMembersByOrgVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListTeamMembersByOrgVariables {
  organizationId: UUIDString;
}
```
### Return Type
Recall that executing the `ListTeamMembersByOrg` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTeamMembersByOrgData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTeamMembersByOrgData {
  teamMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    teamId: UUIDString;
    userId: UUIDString;
    role: TeamMemberRole;
    joinedAt: TimestampString;
  } & TeamMember_Key)[];
}
```
### Using `ListTeamMembersByOrg`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTeamMembersByOrg, ListTeamMembersByOrgVariables } from '@strata/dataconnect-web';

// The `ListTeamMembersByOrg` query requires an argument of type `ListTeamMembersByOrgVariables`:
const listTeamMembersByOrgVars: ListTeamMembersByOrgVariables = {
  organizationId: ..., 
};

// Call the `listTeamMembersByOrg()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTeamMembersByOrg(listTeamMembersByOrgVars);
// Variables can be defined inline as well.
const { data } = await listTeamMembersByOrg({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTeamMembersByOrg(dataConnect, listTeamMembersByOrgVars);

console.log(data.teamMembers);

// Or, you can use the `Promise` API.
listTeamMembersByOrg(listTeamMembersByOrgVars).then((response) => {
  const data = response.data;
  console.log(data.teamMembers);
});
```

### Using `ListTeamMembersByOrg`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTeamMembersByOrgRef, ListTeamMembersByOrgVariables } from '@strata/dataconnect-web';

// The `ListTeamMembersByOrg` query requires an argument of type `ListTeamMembersByOrgVariables`:
const listTeamMembersByOrgVars: ListTeamMembersByOrgVariables = {
  organizationId: ..., 
};

// Call the `listTeamMembersByOrgRef()` function to get a reference to the query.
const ref = listTeamMembersByOrgRef(listTeamMembersByOrgVars);
// Variables can be defined inline as well.
const ref = listTeamMembersByOrgRef({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTeamMembersByOrgRef(dataConnect, listTeamMembersByOrgVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.teamMembers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.teamMembers);
});
```

## ListTeamMembersByTeam
You can execute the `ListTeamMembersByTeam` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTeamMembersByTeam(vars: ListTeamMembersByTeamVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamMembersByTeamData, ListTeamMembersByTeamVariables>;

interface ListTeamMembersByTeamRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTeamMembersByTeamVariables): QueryRef<ListTeamMembersByTeamData, ListTeamMembersByTeamVariables>;
}
export const listTeamMembersByTeamRef: ListTeamMembersByTeamRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTeamMembersByTeam(dc: DataConnect, vars: ListTeamMembersByTeamVariables, options?: ExecuteQueryOptions): QueryPromise<ListTeamMembersByTeamData, ListTeamMembersByTeamVariables>;

interface ListTeamMembersByTeamRef {
  ...
  (dc: DataConnect, vars: ListTeamMembersByTeamVariables): QueryRef<ListTeamMembersByTeamData, ListTeamMembersByTeamVariables>;
}
export const listTeamMembersByTeamRef: ListTeamMembersByTeamRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTeamMembersByTeamRef:
```typescript
const name = listTeamMembersByTeamRef.operationName;
console.log(name);
```

### Variables
The `ListTeamMembersByTeam` query requires an argument of type `ListTeamMembersByTeamVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListTeamMembersByTeamVariables {
  teamId: UUIDString;
}
```
### Return Type
Recall that executing the `ListTeamMembersByTeam` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTeamMembersByTeamData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTeamMembersByTeamData {
  teamMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    teamId: UUIDString;
    userId: UUIDString;
    role: TeamMemberRole;
    joinedAt: TimestampString;
  } & TeamMember_Key)[];
}
```
### Using `ListTeamMembersByTeam`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTeamMembersByTeam, ListTeamMembersByTeamVariables } from '@strata/dataconnect-web';

// The `ListTeamMembersByTeam` query requires an argument of type `ListTeamMembersByTeamVariables`:
const listTeamMembersByTeamVars: ListTeamMembersByTeamVariables = {
  teamId: ..., 
};

// Call the `listTeamMembersByTeam()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTeamMembersByTeam(listTeamMembersByTeamVars);
// Variables can be defined inline as well.
const { data } = await listTeamMembersByTeam({ teamId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTeamMembersByTeam(dataConnect, listTeamMembersByTeamVars);

console.log(data.teamMembers);

// Or, you can use the `Promise` API.
listTeamMembersByTeam(listTeamMembersByTeamVars).then((response) => {
  const data = response.data;
  console.log(data.teamMembers);
});
```

### Using `ListTeamMembersByTeam`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTeamMembersByTeamRef, ListTeamMembersByTeamVariables } from '@strata/dataconnect-web';

// The `ListTeamMembersByTeam` query requires an argument of type `ListTeamMembersByTeamVariables`:
const listTeamMembersByTeamVars: ListTeamMembersByTeamVariables = {
  teamId: ..., 
};

// Call the `listTeamMembersByTeamRef()` function to get a reference to the query.
const ref = listTeamMembersByTeamRef(listTeamMembersByTeamVars);
// Variables can be defined inline as well.
const ref = listTeamMembersByTeamRef({ teamId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTeamMembersByTeamRef(dataConnect, listTeamMembersByTeamVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.teamMembers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.teamMembers);
});
```

## ListProjectsByOrg
You can execute the `ListProjectsByOrg` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listProjectsByOrg(vars: ListProjectsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectsByOrgData, ListProjectsByOrgVariables>;

interface ListProjectsByOrgRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListProjectsByOrgVariables): QueryRef<ListProjectsByOrgData, ListProjectsByOrgVariables>;
}
export const listProjectsByOrgRef: ListProjectsByOrgRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listProjectsByOrg(dc: DataConnect, vars: ListProjectsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectsByOrgData, ListProjectsByOrgVariables>;

interface ListProjectsByOrgRef {
  ...
  (dc: DataConnect, vars: ListProjectsByOrgVariables): QueryRef<ListProjectsByOrgData, ListProjectsByOrgVariables>;
}
export const listProjectsByOrgRef: ListProjectsByOrgRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listProjectsByOrgRef:
```typescript
const name = listProjectsByOrgRef.operationName;
console.log(name);
```

### Variables
The `ListProjectsByOrg` query requires an argument of type `ListProjectsByOrgVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListProjectsByOrgVariables {
  organizationId: UUIDString;
}
```
### Return Type
Recall that executing the `ListProjectsByOrg` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListProjectsByOrgData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListProjectsByOrgData {
  projects: ({
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    key: string;
    description?: string | null;
    status: ProjectStatus;
    priority: Priority;
    startDate?: TimestampString | null;
    deadline?: TimestampString | null;
    managerId?: UUIDString | null;
    teamId?: UUIDString | null;
    color: string;
    isPrivate: boolean;
    taskCounter: number;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Project_Key)[];
}
```
### Using `ListProjectsByOrg`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listProjectsByOrg, ListProjectsByOrgVariables } from '@strata/dataconnect-web';

// The `ListProjectsByOrg` query requires an argument of type `ListProjectsByOrgVariables`:
const listProjectsByOrgVars: ListProjectsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listProjectsByOrg()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listProjectsByOrg(listProjectsByOrgVars);
// Variables can be defined inline as well.
const { data } = await listProjectsByOrg({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listProjectsByOrg(dataConnect, listProjectsByOrgVars);

console.log(data.projects);

// Or, you can use the `Promise` API.
listProjectsByOrg(listProjectsByOrgVars).then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

### Using `ListProjectsByOrg`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listProjectsByOrgRef, ListProjectsByOrgVariables } from '@strata/dataconnect-web';

// The `ListProjectsByOrg` query requires an argument of type `ListProjectsByOrgVariables`:
const listProjectsByOrgVars: ListProjectsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listProjectsByOrgRef()` function to get a reference to the query.
const ref = listProjectsByOrgRef(listProjectsByOrgVars);
// Variables can be defined inline as well.
const ref = listProjectsByOrgRef({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listProjectsByOrgRef(dataConnect, listProjectsByOrgVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.projects);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

## GetProjectById
You can execute the `GetProjectById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getProjectById(vars: GetProjectByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectByIdData, GetProjectByIdVariables>;

interface GetProjectByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProjectByIdVariables): QueryRef<GetProjectByIdData, GetProjectByIdVariables>;
}
export const getProjectByIdRef: GetProjectByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getProjectById(dc: DataConnect, vars: GetProjectByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectByIdData, GetProjectByIdVariables>;

interface GetProjectByIdRef {
  ...
  (dc: DataConnect, vars: GetProjectByIdVariables): QueryRef<GetProjectByIdData, GetProjectByIdVariables>;
}
export const getProjectByIdRef: GetProjectByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getProjectByIdRef:
```typescript
const name = getProjectByIdRef.operationName;
console.log(name);
```

### Variables
The `GetProjectById` query requires an argument of type `GetProjectByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetProjectByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetProjectById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetProjectByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetProjectByIdData {
  project?: {
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    key: string;
    description?: string | null;
    status: ProjectStatus;
    priority: Priority;
    startDate?: TimestampString | null;
    deadline?: TimestampString | null;
    managerId?: UUIDString | null;
    teamId?: UUIDString | null;
    color: string;
    isPrivate: boolean;
    taskCounter: number;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Project_Key;
}
```
### Using `GetProjectById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getProjectById, GetProjectByIdVariables } from '@strata/dataconnect-web';

// The `GetProjectById` query requires an argument of type `GetProjectByIdVariables`:
const getProjectByIdVars: GetProjectByIdVariables = {
  id: ..., 
};

// Call the `getProjectById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getProjectById(getProjectByIdVars);
// Variables can be defined inline as well.
const { data } = await getProjectById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getProjectById(dataConnect, getProjectByIdVars);

console.log(data.project);

// Or, you can use the `Promise` API.
getProjectById(getProjectByIdVars).then((response) => {
  const data = response.data;
  console.log(data.project);
});
```

### Using `GetProjectById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getProjectByIdRef, GetProjectByIdVariables } from '@strata/dataconnect-web';

// The `GetProjectById` query requires an argument of type `GetProjectByIdVariables`:
const getProjectByIdVars: GetProjectByIdVariables = {
  id: ..., 
};

// Call the `getProjectByIdRef()` function to get a reference to the query.
const ref = getProjectByIdRef(getProjectByIdVars);
// Variables can be defined inline as well.
const ref = getProjectByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getProjectByIdRef(dataConnect, getProjectByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.project);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.project);
});
```

## GetProjectByKey
You can execute the `GetProjectByKey` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getProjectByKey(vars: GetProjectByKeyVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectByKeyData, GetProjectByKeyVariables>;

interface GetProjectByKeyRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetProjectByKeyVariables): QueryRef<GetProjectByKeyData, GetProjectByKeyVariables>;
}
export const getProjectByKeyRef: GetProjectByKeyRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getProjectByKey(dc: DataConnect, vars: GetProjectByKeyVariables, options?: ExecuteQueryOptions): QueryPromise<GetProjectByKeyData, GetProjectByKeyVariables>;

interface GetProjectByKeyRef {
  ...
  (dc: DataConnect, vars: GetProjectByKeyVariables): QueryRef<GetProjectByKeyData, GetProjectByKeyVariables>;
}
export const getProjectByKeyRef: GetProjectByKeyRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getProjectByKeyRef:
```typescript
const name = getProjectByKeyRef.operationName;
console.log(name);
```

### Variables
The `GetProjectByKey` query requires an argument of type `GetProjectByKeyVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetProjectByKeyVariables {
  organizationId: UUIDString;
  key: string;
}
```
### Return Type
Recall that executing the `GetProjectByKey` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetProjectByKeyData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetProjectByKeyData {
  projects: ({
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    key: string;
    description?: string | null;
    status: ProjectStatus;
    priority: Priority;
    startDate?: TimestampString | null;
    deadline?: TimestampString | null;
    managerId?: UUIDString | null;
    teamId?: UUIDString | null;
    color: string;
    isPrivate: boolean;
    taskCounter: number;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Project_Key)[];
}
```
### Using `GetProjectByKey`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getProjectByKey, GetProjectByKeyVariables } from '@strata/dataconnect-web';

// The `GetProjectByKey` query requires an argument of type `GetProjectByKeyVariables`:
const getProjectByKeyVars: GetProjectByKeyVariables = {
  organizationId: ..., 
  key: ..., 
};

// Call the `getProjectByKey()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getProjectByKey(getProjectByKeyVars);
// Variables can be defined inline as well.
const { data } = await getProjectByKey({ organizationId: ..., key: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getProjectByKey(dataConnect, getProjectByKeyVars);

console.log(data.projects);

// Or, you can use the `Promise` API.
getProjectByKey(getProjectByKeyVars).then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

### Using `GetProjectByKey`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getProjectByKeyRef, GetProjectByKeyVariables } from '@strata/dataconnect-web';

// The `GetProjectByKey` query requires an argument of type `GetProjectByKeyVariables`:
const getProjectByKeyVars: GetProjectByKeyVariables = {
  organizationId: ..., 
  key: ..., 
};

// Call the `getProjectByKeyRef()` function to get a reference to the query.
const ref = getProjectByKeyRef(getProjectByKeyVars);
// Variables can be defined inline as well.
const ref = getProjectByKeyRef({ organizationId: ..., key: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getProjectByKeyRef(dataConnect, getProjectByKeyVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.projects);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

## ListProjectsByIds
You can execute the `ListProjectsByIds` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listProjectsByIds(vars: ListProjectsByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectsByIdsData, ListProjectsByIdsVariables>;

interface ListProjectsByIdsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListProjectsByIdsVariables): QueryRef<ListProjectsByIdsData, ListProjectsByIdsVariables>;
}
export const listProjectsByIdsRef: ListProjectsByIdsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listProjectsByIds(dc: DataConnect, vars: ListProjectsByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectsByIdsData, ListProjectsByIdsVariables>;

interface ListProjectsByIdsRef {
  ...
  (dc: DataConnect, vars: ListProjectsByIdsVariables): QueryRef<ListProjectsByIdsData, ListProjectsByIdsVariables>;
}
export const listProjectsByIdsRef: ListProjectsByIdsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listProjectsByIdsRef:
```typescript
const name = listProjectsByIdsRef.operationName;
console.log(name);
```

### Variables
The `ListProjectsByIds` query requires an argument of type `ListProjectsByIdsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListProjectsByIdsVariables {
  ids: UUIDString[];
}
```
### Return Type
Recall that executing the `ListProjectsByIds` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListProjectsByIdsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListProjectsByIdsData {
  projects: ({
    id: UUIDString;
    organizationId: UUIDString;
    name: string;
    key: string;
    description?: string | null;
    status: ProjectStatus;
    priority: Priority;
    startDate?: TimestampString | null;
    deadline?: TimestampString | null;
    managerId?: UUIDString | null;
    teamId?: UUIDString | null;
    color: string;
    isPrivate: boolean;
    taskCounter: number;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & Project_Key)[];
}
```
### Using `ListProjectsByIds`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listProjectsByIds, ListProjectsByIdsVariables } from '@strata/dataconnect-web';

// The `ListProjectsByIds` query requires an argument of type `ListProjectsByIdsVariables`:
const listProjectsByIdsVars: ListProjectsByIdsVariables = {
  ids: ..., 
};

// Call the `listProjectsByIds()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listProjectsByIds(listProjectsByIdsVars);
// Variables can be defined inline as well.
const { data } = await listProjectsByIds({ ids: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listProjectsByIds(dataConnect, listProjectsByIdsVars);

console.log(data.projects);

// Or, you can use the `Promise` API.
listProjectsByIds(listProjectsByIdsVars).then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

### Using `ListProjectsByIds`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listProjectsByIdsRef, ListProjectsByIdsVariables } from '@strata/dataconnect-web';

// The `ListProjectsByIds` query requires an argument of type `ListProjectsByIdsVariables`:
const listProjectsByIdsVars: ListProjectsByIdsVariables = {
  ids: ..., 
};

// Call the `listProjectsByIdsRef()` function to get a reference to the query.
const ref = listProjectsByIdsRef(listProjectsByIdsVars);
// Variables can be defined inline as well.
const ref = listProjectsByIdsRef({ ids: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listProjectsByIdsRef(dataConnect, listProjectsByIdsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.projects);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

## ListProjectMembersByOrg
You can execute the `ListProjectMembersByOrg` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listProjectMembersByOrg(vars: ListProjectMembersByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectMembersByOrgData, ListProjectMembersByOrgVariables>;

interface ListProjectMembersByOrgRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListProjectMembersByOrgVariables): QueryRef<ListProjectMembersByOrgData, ListProjectMembersByOrgVariables>;
}
export const listProjectMembersByOrgRef: ListProjectMembersByOrgRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listProjectMembersByOrg(dc: DataConnect, vars: ListProjectMembersByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectMembersByOrgData, ListProjectMembersByOrgVariables>;

interface ListProjectMembersByOrgRef {
  ...
  (dc: DataConnect, vars: ListProjectMembersByOrgVariables): QueryRef<ListProjectMembersByOrgData, ListProjectMembersByOrgVariables>;
}
export const listProjectMembersByOrgRef: ListProjectMembersByOrgRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listProjectMembersByOrgRef:
```typescript
const name = listProjectMembersByOrgRef.operationName;
console.log(name);
```

### Variables
The `ListProjectMembersByOrg` query requires an argument of type `ListProjectMembersByOrgVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListProjectMembersByOrgVariables {
  organizationId: UUIDString;
}
```
### Return Type
Recall that executing the `ListProjectMembersByOrg` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListProjectMembersByOrgData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListProjectMembersByOrgData {
  projectMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    userId: UUIDString;
    role: ProjectMemberRole;
    addedById?: UUIDString | null;
    createdAt: TimestampString;
  } & ProjectMember_Key)[];
}
```
### Using `ListProjectMembersByOrg`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listProjectMembersByOrg, ListProjectMembersByOrgVariables } from '@strata/dataconnect-web';

// The `ListProjectMembersByOrg` query requires an argument of type `ListProjectMembersByOrgVariables`:
const listProjectMembersByOrgVars: ListProjectMembersByOrgVariables = {
  organizationId: ..., 
};

// Call the `listProjectMembersByOrg()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listProjectMembersByOrg(listProjectMembersByOrgVars);
// Variables can be defined inline as well.
const { data } = await listProjectMembersByOrg({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listProjectMembersByOrg(dataConnect, listProjectMembersByOrgVars);

console.log(data.projectMembers);

// Or, you can use the `Promise` API.
listProjectMembersByOrg(listProjectMembersByOrgVars).then((response) => {
  const data = response.data;
  console.log(data.projectMembers);
});
```

### Using `ListProjectMembersByOrg`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listProjectMembersByOrgRef, ListProjectMembersByOrgVariables } from '@strata/dataconnect-web';

// The `ListProjectMembersByOrg` query requires an argument of type `ListProjectMembersByOrgVariables`:
const listProjectMembersByOrgVars: ListProjectMembersByOrgVariables = {
  organizationId: ..., 
};

// Call the `listProjectMembersByOrgRef()` function to get a reference to the query.
const ref = listProjectMembersByOrgRef(listProjectMembersByOrgVars);
// Variables can be defined inline as well.
const ref = listProjectMembersByOrgRef({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listProjectMembersByOrgRef(dataConnect, listProjectMembersByOrgVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.projectMembers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.projectMembers);
});
```

## ListProjectMembersByProject
You can execute the `ListProjectMembersByProject` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listProjectMembersByProject(vars: ListProjectMembersByProjectVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectMembersByProjectData, ListProjectMembersByProjectVariables>;

interface ListProjectMembersByProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListProjectMembersByProjectVariables): QueryRef<ListProjectMembersByProjectData, ListProjectMembersByProjectVariables>;
}
export const listProjectMembersByProjectRef: ListProjectMembersByProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listProjectMembersByProject(dc: DataConnect, vars: ListProjectMembersByProjectVariables, options?: ExecuteQueryOptions): QueryPromise<ListProjectMembersByProjectData, ListProjectMembersByProjectVariables>;

interface ListProjectMembersByProjectRef {
  ...
  (dc: DataConnect, vars: ListProjectMembersByProjectVariables): QueryRef<ListProjectMembersByProjectData, ListProjectMembersByProjectVariables>;
}
export const listProjectMembersByProjectRef: ListProjectMembersByProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listProjectMembersByProjectRef:
```typescript
const name = listProjectMembersByProjectRef.operationName;
console.log(name);
```

### Variables
The `ListProjectMembersByProject` query requires an argument of type `ListProjectMembersByProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListProjectMembersByProjectVariables {
  projectId: UUIDString;
}
```
### Return Type
Recall that executing the `ListProjectMembersByProject` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListProjectMembersByProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListProjectMembersByProjectData {
  projectMembers: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    userId: UUIDString;
    role: ProjectMemberRole;
    addedById?: UUIDString | null;
    createdAt: TimestampString;
  } & ProjectMember_Key)[];
}
```
### Using `ListProjectMembersByProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listProjectMembersByProject, ListProjectMembersByProjectVariables } from '@strata/dataconnect-web';

// The `ListProjectMembersByProject` query requires an argument of type `ListProjectMembersByProjectVariables`:
const listProjectMembersByProjectVars: ListProjectMembersByProjectVariables = {
  projectId: ..., 
};

// Call the `listProjectMembersByProject()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listProjectMembersByProject(listProjectMembersByProjectVars);
// Variables can be defined inline as well.
const { data } = await listProjectMembersByProject({ projectId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listProjectMembersByProject(dataConnect, listProjectMembersByProjectVars);

console.log(data.projectMembers);

// Or, you can use the `Promise` API.
listProjectMembersByProject(listProjectMembersByProjectVars).then((response) => {
  const data = response.data;
  console.log(data.projectMembers);
});
```

### Using `ListProjectMembersByProject`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listProjectMembersByProjectRef, ListProjectMembersByProjectVariables } from '@strata/dataconnect-web';

// The `ListProjectMembersByProject` query requires an argument of type `ListProjectMembersByProjectVariables`:
const listProjectMembersByProjectVars: ListProjectMembersByProjectVariables = {
  projectId: ..., 
};

// Call the `listProjectMembersByProjectRef()` function to get a reference to the query.
const ref = listProjectMembersByProjectRef(listProjectMembersByProjectVars);
// Variables can be defined inline as well.
const ref = listProjectMembersByProjectRef({ projectId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listProjectMembersByProjectRef(dataConnect, listProjectMembersByProjectVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.projectMembers);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.projectMembers);
});
```

## ListLabelsByOrg
You can execute the `ListLabelsByOrg` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listLabelsByOrg(vars: ListLabelsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListLabelsByOrgData, ListLabelsByOrgVariables>;

interface ListLabelsByOrgRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListLabelsByOrgVariables): QueryRef<ListLabelsByOrgData, ListLabelsByOrgVariables>;
}
export const listLabelsByOrgRef: ListLabelsByOrgRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listLabelsByOrg(dc: DataConnect, vars: ListLabelsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListLabelsByOrgData, ListLabelsByOrgVariables>;

interface ListLabelsByOrgRef {
  ...
  (dc: DataConnect, vars: ListLabelsByOrgVariables): QueryRef<ListLabelsByOrgData, ListLabelsByOrgVariables>;
}
export const listLabelsByOrgRef: ListLabelsByOrgRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listLabelsByOrgRef:
```typescript
const name = listLabelsByOrgRef.operationName;
console.log(name);
```

### Variables
The `ListLabelsByOrg` query requires an argument of type `ListLabelsByOrgVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListLabelsByOrgVariables {
  organizationId: UUIDString;
}
```
### Return Type
Recall that executing the `ListLabelsByOrg` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListLabelsByOrgData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListLabelsByOrgData {
  labels: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId?: UUIDString | null;
    name: string;
    color: string;
  } & Label_Key)[];
}
```
### Using `ListLabelsByOrg`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listLabelsByOrg, ListLabelsByOrgVariables } from '@strata/dataconnect-web';

// The `ListLabelsByOrg` query requires an argument of type `ListLabelsByOrgVariables`:
const listLabelsByOrgVars: ListLabelsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listLabelsByOrg()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listLabelsByOrg(listLabelsByOrgVars);
// Variables can be defined inline as well.
const { data } = await listLabelsByOrg({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listLabelsByOrg(dataConnect, listLabelsByOrgVars);

console.log(data.labels);

// Or, you can use the `Promise` API.
listLabelsByOrg(listLabelsByOrgVars).then((response) => {
  const data = response.data;
  console.log(data.labels);
});
```

### Using `ListLabelsByOrg`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listLabelsByOrgRef, ListLabelsByOrgVariables } from '@strata/dataconnect-web';

// The `ListLabelsByOrg` query requires an argument of type `ListLabelsByOrgVariables`:
const listLabelsByOrgVars: ListLabelsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listLabelsByOrgRef()` function to get a reference to the query.
const ref = listLabelsByOrgRef(listLabelsByOrgVars);
// Variables can be defined inline as well.
const ref = listLabelsByOrgRef({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listLabelsByOrgRef(dataConnect, listLabelsByOrgVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.labels);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.labels);
});
```

## ListLabelsByIds
You can execute the `ListLabelsByIds` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listLabelsByIds(vars: ListLabelsByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListLabelsByIdsData, ListLabelsByIdsVariables>;

interface ListLabelsByIdsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListLabelsByIdsVariables): QueryRef<ListLabelsByIdsData, ListLabelsByIdsVariables>;
}
export const listLabelsByIdsRef: ListLabelsByIdsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listLabelsByIds(dc: DataConnect, vars: ListLabelsByIdsVariables, options?: ExecuteQueryOptions): QueryPromise<ListLabelsByIdsData, ListLabelsByIdsVariables>;

interface ListLabelsByIdsRef {
  ...
  (dc: DataConnect, vars: ListLabelsByIdsVariables): QueryRef<ListLabelsByIdsData, ListLabelsByIdsVariables>;
}
export const listLabelsByIdsRef: ListLabelsByIdsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listLabelsByIdsRef:
```typescript
const name = listLabelsByIdsRef.operationName;
console.log(name);
```

### Variables
The `ListLabelsByIds` query requires an argument of type `ListLabelsByIdsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListLabelsByIdsVariables {
  ids: UUIDString[];
}
```
### Return Type
Recall that executing the `ListLabelsByIds` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListLabelsByIdsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListLabelsByIdsData {
  labels: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId?: UUIDString | null;
    name: string;
    color: string;
  } & Label_Key)[];
}
```
### Using `ListLabelsByIds`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listLabelsByIds, ListLabelsByIdsVariables } from '@strata/dataconnect-web';

// The `ListLabelsByIds` query requires an argument of type `ListLabelsByIdsVariables`:
const listLabelsByIdsVars: ListLabelsByIdsVariables = {
  ids: ..., 
};

// Call the `listLabelsByIds()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listLabelsByIds(listLabelsByIdsVars);
// Variables can be defined inline as well.
const { data } = await listLabelsByIds({ ids: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listLabelsByIds(dataConnect, listLabelsByIdsVars);

console.log(data.labels);

// Or, you can use the `Promise` API.
listLabelsByIds(listLabelsByIdsVars).then((response) => {
  const data = response.data;
  console.log(data.labels);
});
```

### Using `ListLabelsByIds`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listLabelsByIdsRef, ListLabelsByIdsVariables } from '@strata/dataconnect-web';

// The `ListLabelsByIds` query requires an argument of type `ListLabelsByIdsVariables`:
const listLabelsByIdsVars: ListLabelsByIdsVariables = {
  ids: ..., 
};

// Call the `listLabelsByIdsRef()` function to get a reference to the query.
const ref = listLabelsByIdsRef(listLabelsByIdsVars);
// Variables can be defined inline as well.
const ref = listLabelsByIdsRef({ ids: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listLabelsByIdsRef(dataConnect, listLabelsByIdsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.labels);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.labels);
});
```

## GetLabelById
You can execute the `GetLabelById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getLabelById(vars: GetLabelByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetLabelByIdData, GetLabelByIdVariables>;

interface GetLabelByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetLabelByIdVariables): QueryRef<GetLabelByIdData, GetLabelByIdVariables>;
}
export const getLabelByIdRef: GetLabelByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getLabelById(dc: DataConnect, vars: GetLabelByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetLabelByIdData, GetLabelByIdVariables>;

interface GetLabelByIdRef {
  ...
  (dc: DataConnect, vars: GetLabelByIdVariables): QueryRef<GetLabelByIdData, GetLabelByIdVariables>;
}
export const getLabelByIdRef: GetLabelByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getLabelByIdRef:
```typescript
const name = getLabelByIdRef.operationName;
console.log(name);
```

### Variables
The `GetLabelById` query requires an argument of type `GetLabelByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetLabelByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetLabelById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetLabelByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetLabelByIdData {
  label?: {
    id: UUIDString;
    organizationId: UUIDString;
    projectId?: UUIDString | null;
    name: string;
    color: string;
  } & Label_Key;
}
```
### Using `GetLabelById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getLabelById, GetLabelByIdVariables } from '@strata/dataconnect-web';

// The `GetLabelById` query requires an argument of type `GetLabelByIdVariables`:
const getLabelByIdVars: GetLabelByIdVariables = {
  id: ..., 
};

// Call the `getLabelById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getLabelById(getLabelByIdVars);
// Variables can be defined inline as well.
const { data } = await getLabelById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getLabelById(dataConnect, getLabelByIdVars);

console.log(data.label);

// Or, you can use the `Promise` API.
getLabelById(getLabelByIdVars).then((response) => {
  const data = response.data;
  console.log(data.label);
});
```

### Using `GetLabelById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getLabelByIdRef, GetLabelByIdVariables } from '@strata/dataconnect-web';

// The `GetLabelById` query requires an argument of type `GetLabelByIdVariables`:
const getLabelByIdVars: GetLabelByIdVariables = {
  id: ..., 
};

// Call the `getLabelByIdRef()` function to get a reference to the query.
const ref = getLabelByIdRef(getLabelByIdVars);
// Variables can be defined inline as well.
const ref = getLabelByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getLabelByIdRef(dataConnect, getLabelByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.label);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.label);
});
```

## ListTasksByProject
You can execute the `ListTasksByProject` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTasksByProject(vars: ListTasksByProjectVariables, options?: ExecuteQueryOptions): QueryPromise<ListTasksByProjectData, ListTasksByProjectVariables>;

interface ListTasksByProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTasksByProjectVariables): QueryRef<ListTasksByProjectData, ListTasksByProjectVariables>;
}
export const listTasksByProjectRef: ListTasksByProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTasksByProject(dc: DataConnect, vars: ListTasksByProjectVariables, options?: ExecuteQueryOptions): QueryPromise<ListTasksByProjectData, ListTasksByProjectVariables>;

interface ListTasksByProjectRef {
  ...
  (dc: DataConnect, vars: ListTasksByProjectVariables): QueryRef<ListTasksByProjectData, ListTasksByProjectVariables>;
}
export const listTasksByProjectRef: ListTasksByProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTasksByProjectRef:
```typescript
const name = listTasksByProjectRef.operationName;
console.log(name);
```

### Variables
The `ListTasksByProject` query requires an argument of type `ListTasksByProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListTasksByProjectVariables {
  projectId: UUIDString;
  organizationId: UUIDString;
}
```
### Return Type
Recall that executing the `ListTasksByProject` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTasksByProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTasksByProjectData {
  tasks: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    identifier: string;
    title: string;
    description?: string | null;
    status: string;
    priority: Priority;
    order: number;
    assigneeId?: UUIDString | null;
    reporterId: UUIDString;
    startDate?: TimestampString | null;
    dueDate?: TimestampString | null;
    estimatedHours?: number | null;
    completedAt?: TimestampString | null;
    deadlineReminderSentAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    labels_via_TaskLabel: ({
      id: UUIDString;
      organizationId: UUIDString;
      projectId?: UUIDString | null;
      name: string;
      color: string;
    } & Label_Key)[];
  } & Task_Key)[];
}
```
### Using `ListTasksByProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTasksByProject, ListTasksByProjectVariables } from '@strata/dataconnect-web';

// The `ListTasksByProject` query requires an argument of type `ListTasksByProjectVariables`:
const listTasksByProjectVars: ListTasksByProjectVariables = {
  projectId: ..., 
  organizationId: ..., 
};

// Call the `listTasksByProject()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTasksByProject(listTasksByProjectVars);
// Variables can be defined inline as well.
const { data } = await listTasksByProject({ projectId: ..., organizationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTasksByProject(dataConnect, listTasksByProjectVars);

console.log(data.tasks);

// Or, you can use the `Promise` API.
listTasksByProject(listTasksByProjectVars).then((response) => {
  const data = response.data;
  console.log(data.tasks);
});
```

### Using `ListTasksByProject`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTasksByProjectRef, ListTasksByProjectVariables } from '@strata/dataconnect-web';

// The `ListTasksByProject` query requires an argument of type `ListTasksByProjectVariables`:
const listTasksByProjectVars: ListTasksByProjectVariables = {
  projectId: ..., 
  organizationId: ..., 
};

// Call the `listTasksByProjectRef()` function to get a reference to the query.
const ref = listTasksByProjectRef(listTasksByProjectVars);
// Variables can be defined inline as well.
const ref = listTasksByProjectRef({ projectId: ..., organizationId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTasksByProjectRef(dataConnect, listTasksByProjectVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.tasks);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.tasks);
});
```

## ListTasksByOrg
You can execute the `ListTasksByOrg` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTasksByOrg(vars: ListTasksByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTasksByOrgData, ListTasksByOrgVariables>;

interface ListTasksByOrgRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTasksByOrgVariables): QueryRef<ListTasksByOrgData, ListTasksByOrgVariables>;
}
export const listTasksByOrgRef: ListTasksByOrgRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTasksByOrg(dc: DataConnect, vars: ListTasksByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTasksByOrgData, ListTasksByOrgVariables>;

interface ListTasksByOrgRef {
  ...
  (dc: DataConnect, vars: ListTasksByOrgVariables): QueryRef<ListTasksByOrgData, ListTasksByOrgVariables>;
}
export const listTasksByOrgRef: ListTasksByOrgRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTasksByOrgRef:
```typescript
const name = listTasksByOrgRef.operationName;
console.log(name);
```

### Variables
The `ListTasksByOrg` query requires an argument of type `ListTasksByOrgVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListTasksByOrgVariables {
  organizationId: UUIDString;
}
```
### Return Type
Recall that executing the `ListTasksByOrg` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTasksByOrgData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTasksByOrgData {
  tasks: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    identifier: string;
    title: string;
    description?: string | null;
    status: string;
    priority: Priority;
    order: number;
    assigneeId?: UUIDString | null;
    reporterId: UUIDString;
    startDate?: TimestampString | null;
    dueDate?: TimestampString | null;
    estimatedHours?: number | null;
    completedAt?: TimestampString | null;
    deadlineReminderSentAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    labels_via_TaskLabel: ({
      id: UUIDString;
      organizationId: UUIDString;
      projectId?: UUIDString | null;
      name: string;
      color: string;
    } & Label_Key)[];
  } & Task_Key)[];
}
```
### Using `ListTasksByOrg`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTasksByOrg, ListTasksByOrgVariables } from '@strata/dataconnect-web';

// The `ListTasksByOrg` query requires an argument of type `ListTasksByOrgVariables`:
const listTasksByOrgVars: ListTasksByOrgVariables = {
  organizationId: ..., 
};

// Call the `listTasksByOrg()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTasksByOrg(listTasksByOrgVars);
// Variables can be defined inline as well.
const { data } = await listTasksByOrg({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTasksByOrg(dataConnect, listTasksByOrgVars);

console.log(data.tasks);

// Or, you can use the `Promise` API.
listTasksByOrg(listTasksByOrgVars).then((response) => {
  const data = response.data;
  console.log(data.tasks);
});
```

### Using `ListTasksByOrg`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTasksByOrgRef, ListTasksByOrgVariables } from '@strata/dataconnect-web';

// The `ListTasksByOrg` query requires an argument of type `ListTasksByOrgVariables`:
const listTasksByOrgVars: ListTasksByOrgVariables = {
  organizationId: ..., 
};

// Call the `listTasksByOrgRef()` function to get a reference to the query.
const ref = listTasksByOrgRef(listTasksByOrgVars);
// Variables can be defined inline as well.
const ref = listTasksByOrgRef({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTasksByOrgRef(dataConnect, listTasksByOrgVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.tasks);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.tasks);
});
```

## ListUpcomingTasks
You can execute the `ListUpcomingTasks` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listUpcomingTasks(vars: ListUpcomingTasksVariables, options?: ExecuteQueryOptions): QueryPromise<ListUpcomingTasksData, ListUpcomingTasksVariables>;

interface ListUpcomingTasksRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListUpcomingTasksVariables): QueryRef<ListUpcomingTasksData, ListUpcomingTasksVariables>;
}
export const listUpcomingTasksRef: ListUpcomingTasksRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listUpcomingTasks(dc: DataConnect, vars: ListUpcomingTasksVariables, options?: ExecuteQueryOptions): QueryPromise<ListUpcomingTasksData, ListUpcomingTasksVariables>;

interface ListUpcomingTasksRef {
  ...
  (dc: DataConnect, vars: ListUpcomingTasksVariables): QueryRef<ListUpcomingTasksData, ListUpcomingTasksVariables>;
}
export const listUpcomingTasksRef: ListUpcomingTasksRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listUpcomingTasksRef:
```typescript
const name = listUpcomingTasksRef.operationName;
console.log(name);
```

### Variables
The `ListUpcomingTasks` query requires an argument of type `ListUpcomingTasksVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListUpcomingTasksVariables {
  now: TimestampString;
  horizon: TimestampString;
}
```
### Return Type
Recall that executing the `ListUpcomingTasks` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListUpcomingTasksData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListUpcomingTasksData {
  tasks: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    identifier: string;
    title: string;
    status: string;
    assigneeId?: UUIDString | null;
    dueDate?: TimestampString | null;
  } & Task_Key)[];
}
```
### Using `ListUpcomingTasks`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listUpcomingTasks, ListUpcomingTasksVariables } from '@strata/dataconnect-web';

// The `ListUpcomingTasks` query requires an argument of type `ListUpcomingTasksVariables`:
const listUpcomingTasksVars: ListUpcomingTasksVariables = {
  now: ..., 
  horizon: ..., 
};

// Call the `listUpcomingTasks()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listUpcomingTasks(listUpcomingTasksVars);
// Variables can be defined inline as well.
const { data } = await listUpcomingTasks({ now: ..., horizon: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listUpcomingTasks(dataConnect, listUpcomingTasksVars);

console.log(data.tasks);

// Or, you can use the `Promise` API.
listUpcomingTasks(listUpcomingTasksVars).then((response) => {
  const data = response.data;
  console.log(data.tasks);
});
```

### Using `ListUpcomingTasks`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listUpcomingTasksRef, ListUpcomingTasksVariables } from '@strata/dataconnect-web';

// The `ListUpcomingTasks` query requires an argument of type `ListUpcomingTasksVariables`:
const listUpcomingTasksVars: ListUpcomingTasksVariables = {
  now: ..., 
  horizon: ..., 
};

// Call the `listUpcomingTasksRef()` function to get a reference to the query.
const ref = listUpcomingTasksRef(listUpcomingTasksVars);
// Variables can be defined inline as well.
const ref = listUpcomingTasksRef({ now: ..., horizon: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listUpcomingTasksRef(dataConnect, listUpcomingTasksVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.tasks);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.tasks);
});
```

## GetTaskById
You can execute the `GetTaskById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getTaskById(vars: GetTaskByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskByIdData, GetTaskByIdVariables>;

interface GetTaskByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTaskByIdVariables): QueryRef<GetTaskByIdData, GetTaskByIdVariables>;
}
export const getTaskByIdRef: GetTaskByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getTaskById(dc: DataConnect, vars: GetTaskByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskByIdData, GetTaskByIdVariables>;

interface GetTaskByIdRef {
  ...
  (dc: DataConnect, vars: GetTaskByIdVariables): QueryRef<GetTaskByIdData, GetTaskByIdVariables>;
}
export const getTaskByIdRef: GetTaskByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getTaskByIdRef:
```typescript
const name = getTaskByIdRef.operationName;
console.log(name);
```

### Variables
The `GetTaskById` query requires an argument of type `GetTaskByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetTaskByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetTaskById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetTaskByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetTaskByIdData {
  task?: {
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    identifier: string;
    title: string;
    description?: string | null;
    status: string;
    priority: Priority;
    order: number;
    assigneeId?: UUIDString | null;
    reporterId: UUIDString;
    startDate?: TimestampString | null;
    dueDate?: TimestampString | null;
    estimatedHours?: number | null;
    completedAt?: TimestampString | null;
    deadlineReminderSentAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
    labels_via_TaskLabel: ({
      id: UUIDString;
      organizationId: UUIDString;
      projectId?: UUIDString | null;
      name: string;
      color: string;
    } & Label_Key)[];
  } & Task_Key;
}
```
### Using `GetTaskById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getTaskById, GetTaskByIdVariables } from '@strata/dataconnect-web';

// The `GetTaskById` query requires an argument of type `GetTaskByIdVariables`:
const getTaskByIdVars: GetTaskByIdVariables = {
  id: ..., 
};

// Call the `getTaskById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getTaskById(getTaskByIdVars);
// Variables can be defined inline as well.
const { data } = await getTaskById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getTaskById(dataConnect, getTaskByIdVars);

console.log(data.task);

// Or, you can use the `Promise` API.
getTaskById(getTaskByIdVars).then((response) => {
  const data = response.data;
  console.log(data.task);
});
```

### Using `GetTaskById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getTaskByIdRef, GetTaskByIdVariables } from '@strata/dataconnect-web';

// The `GetTaskById` query requires an argument of type `GetTaskByIdVariables`:
const getTaskByIdVars: GetTaskByIdVariables = {
  id: ..., 
};

// Call the `getTaskByIdRef()` function to get a reference to the query.
const ref = getTaskByIdRef(getTaskByIdVars);
// Variables can be defined inline as well.
const ref = getTaskByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getTaskByIdRef(dataConnect, getTaskByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.task);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.task);
});
```

## ListTaskChecklistsByOrg
You can execute the `ListTaskChecklistsByOrg` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTaskChecklistsByOrg(vars: ListTaskChecklistsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskChecklistsByOrgData, ListTaskChecklistsByOrgVariables>;

interface ListTaskChecklistsByOrgRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTaskChecklistsByOrgVariables): QueryRef<ListTaskChecklistsByOrgData, ListTaskChecklistsByOrgVariables>;
}
export const listTaskChecklistsByOrgRef: ListTaskChecklistsByOrgRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTaskChecklistsByOrg(dc: DataConnect, vars: ListTaskChecklistsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskChecklistsByOrgData, ListTaskChecklistsByOrgVariables>;

interface ListTaskChecklistsByOrgRef {
  ...
  (dc: DataConnect, vars: ListTaskChecklistsByOrgVariables): QueryRef<ListTaskChecklistsByOrgData, ListTaskChecklistsByOrgVariables>;
}
export const listTaskChecklistsByOrgRef: ListTaskChecklistsByOrgRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTaskChecklistsByOrgRef:
```typescript
const name = listTaskChecklistsByOrgRef.operationName;
console.log(name);
```

### Variables
The `ListTaskChecklistsByOrg` query requires an argument of type `ListTaskChecklistsByOrgVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListTaskChecklistsByOrgVariables {
  organizationId: UUIDString;
}
```
### Return Type
Recall that executing the `ListTaskChecklistsByOrg` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTaskChecklistsByOrgData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTaskChecklistsByOrgData {
  taskChecklists: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId: UUIDString;
    title: string;
    createdAt: TimestampString;
    taskChecklistItems_on_checklist: ({
      id: UUIDString;
      text: string;
      completed: boolean;
      completedAt?: TimestampString | null;
      completedById?: UUIDString | null;
      order: number;
    } & TaskChecklistItem_Key)[];
  } & TaskChecklist_Key)[];
}
```
### Using `ListTaskChecklistsByOrg`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTaskChecklistsByOrg, ListTaskChecklistsByOrgVariables } from '@strata/dataconnect-web';

// The `ListTaskChecklistsByOrg` query requires an argument of type `ListTaskChecklistsByOrgVariables`:
const listTaskChecklistsByOrgVars: ListTaskChecklistsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listTaskChecklistsByOrg()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTaskChecklistsByOrg(listTaskChecklistsByOrgVars);
// Variables can be defined inline as well.
const { data } = await listTaskChecklistsByOrg({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTaskChecklistsByOrg(dataConnect, listTaskChecklistsByOrgVars);

console.log(data.taskChecklists);

// Or, you can use the `Promise` API.
listTaskChecklistsByOrg(listTaskChecklistsByOrgVars).then((response) => {
  const data = response.data;
  console.log(data.taskChecklists);
});
```

### Using `ListTaskChecklistsByOrg`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTaskChecklistsByOrgRef, ListTaskChecklistsByOrgVariables } from '@strata/dataconnect-web';

// The `ListTaskChecklistsByOrg` query requires an argument of type `ListTaskChecklistsByOrgVariables`:
const listTaskChecklistsByOrgVars: ListTaskChecklistsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listTaskChecklistsByOrgRef()` function to get a reference to the query.
const ref = listTaskChecklistsByOrgRef(listTaskChecklistsByOrgVars);
// Variables can be defined inline as well.
const ref = listTaskChecklistsByOrgRef({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTaskChecklistsByOrgRef(dataConnect, listTaskChecklistsByOrgVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.taskChecklists);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.taskChecklists);
});
```

## ListTaskChecklistsByTask
You can execute the `ListTaskChecklistsByTask` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTaskChecklistsByTask(vars: ListTaskChecklistsByTaskVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskChecklistsByTaskData, ListTaskChecklistsByTaskVariables>;

interface ListTaskChecklistsByTaskRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTaskChecklistsByTaskVariables): QueryRef<ListTaskChecklistsByTaskData, ListTaskChecklistsByTaskVariables>;
}
export const listTaskChecklistsByTaskRef: ListTaskChecklistsByTaskRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTaskChecklistsByTask(dc: DataConnect, vars: ListTaskChecklistsByTaskVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskChecklistsByTaskData, ListTaskChecklistsByTaskVariables>;

interface ListTaskChecklistsByTaskRef {
  ...
  (dc: DataConnect, vars: ListTaskChecklistsByTaskVariables): QueryRef<ListTaskChecklistsByTaskData, ListTaskChecklistsByTaskVariables>;
}
export const listTaskChecklistsByTaskRef: ListTaskChecklistsByTaskRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTaskChecklistsByTaskRef:
```typescript
const name = listTaskChecklistsByTaskRef.operationName;
console.log(name);
```

### Variables
The `ListTaskChecklistsByTask` query requires an argument of type `ListTaskChecklistsByTaskVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListTaskChecklistsByTaskVariables {
  taskId: UUIDString;
}
```
### Return Type
Recall that executing the `ListTaskChecklistsByTask` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTaskChecklistsByTaskData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTaskChecklistsByTaskData {
  taskChecklists: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId: UUIDString;
    title: string;
    createdAt: TimestampString;
    taskChecklistItems_on_checklist: ({
      id: UUIDString;
      text: string;
      completed: boolean;
      completedAt?: TimestampString | null;
      completedById?: UUIDString | null;
      order: number;
    } & TaskChecklistItem_Key)[];
  } & TaskChecklist_Key)[];
}
```
### Using `ListTaskChecklistsByTask`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTaskChecklistsByTask, ListTaskChecklistsByTaskVariables } from '@strata/dataconnect-web';

// The `ListTaskChecklistsByTask` query requires an argument of type `ListTaskChecklistsByTaskVariables`:
const listTaskChecklistsByTaskVars: ListTaskChecklistsByTaskVariables = {
  taskId: ..., 
};

// Call the `listTaskChecklistsByTask()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTaskChecklistsByTask(listTaskChecklistsByTaskVars);
// Variables can be defined inline as well.
const { data } = await listTaskChecklistsByTask({ taskId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTaskChecklistsByTask(dataConnect, listTaskChecklistsByTaskVars);

console.log(data.taskChecklists);

// Or, you can use the `Promise` API.
listTaskChecklistsByTask(listTaskChecklistsByTaskVars).then((response) => {
  const data = response.data;
  console.log(data.taskChecklists);
});
```

### Using `ListTaskChecklistsByTask`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTaskChecklistsByTaskRef, ListTaskChecklistsByTaskVariables } from '@strata/dataconnect-web';

// The `ListTaskChecklistsByTask` query requires an argument of type `ListTaskChecklistsByTaskVariables`:
const listTaskChecklistsByTaskVars: ListTaskChecklistsByTaskVariables = {
  taskId: ..., 
};

// Call the `listTaskChecklistsByTaskRef()` function to get a reference to the query.
const ref = listTaskChecklistsByTaskRef(listTaskChecklistsByTaskVars);
// Variables can be defined inline as well.
const ref = listTaskChecklistsByTaskRef({ taskId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTaskChecklistsByTaskRef(dataConnect, listTaskChecklistsByTaskVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.taskChecklists);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.taskChecklists);
});
```

## GetTaskChecklistById
You can execute the `GetTaskChecklistById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getTaskChecklistById(vars: GetTaskChecklistByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskChecklistByIdData, GetTaskChecklistByIdVariables>;

interface GetTaskChecklistByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTaskChecklistByIdVariables): QueryRef<GetTaskChecklistByIdData, GetTaskChecklistByIdVariables>;
}
export const getTaskChecklistByIdRef: GetTaskChecklistByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getTaskChecklistById(dc: DataConnect, vars: GetTaskChecklistByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskChecklistByIdData, GetTaskChecklistByIdVariables>;

interface GetTaskChecklistByIdRef {
  ...
  (dc: DataConnect, vars: GetTaskChecklistByIdVariables): QueryRef<GetTaskChecklistByIdData, GetTaskChecklistByIdVariables>;
}
export const getTaskChecklistByIdRef: GetTaskChecklistByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getTaskChecklistByIdRef:
```typescript
const name = getTaskChecklistByIdRef.operationName;
console.log(name);
```

### Variables
The `GetTaskChecklistById` query requires an argument of type `GetTaskChecklistByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetTaskChecklistByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetTaskChecklistById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetTaskChecklistByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetTaskChecklistByIdData {
  taskChecklist?: {
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId: UUIDString;
    title: string;
    createdAt: TimestampString;
    taskChecklistItems_on_checklist: ({
      id: UUIDString;
      text: string;
      completed: boolean;
      completedAt?: TimestampString | null;
      completedById?: UUIDString | null;
      order: number;
    } & TaskChecklistItem_Key)[];
  } & TaskChecklist_Key;
}
```
### Using `GetTaskChecklistById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getTaskChecklistById, GetTaskChecklistByIdVariables } from '@strata/dataconnect-web';

// The `GetTaskChecklistById` query requires an argument of type `GetTaskChecklistByIdVariables`:
const getTaskChecklistByIdVars: GetTaskChecklistByIdVariables = {
  id: ..., 
};

// Call the `getTaskChecklistById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getTaskChecklistById(getTaskChecklistByIdVars);
// Variables can be defined inline as well.
const { data } = await getTaskChecklistById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getTaskChecklistById(dataConnect, getTaskChecklistByIdVars);

console.log(data.taskChecklist);

// Or, you can use the `Promise` API.
getTaskChecklistById(getTaskChecklistByIdVars).then((response) => {
  const data = response.data;
  console.log(data.taskChecklist);
});
```

### Using `GetTaskChecklistById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getTaskChecklistByIdRef, GetTaskChecklistByIdVariables } from '@strata/dataconnect-web';

// The `GetTaskChecklistById` query requires an argument of type `GetTaskChecklistByIdVariables`:
const getTaskChecklistByIdVars: GetTaskChecklistByIdVariables = {
  id: ..., 
};

// Call the `getTaskChecklistByIdRef()` function to get a reference to the query.
const ref = getTaskChecklistByIdRef(getTaskChecklistByIdVars);
// Variables can be defined inline as well.
const ref = getTaskChecklistByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getTaskChecklistByIdRef(dataConnect, getTaskChecklistByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.taskChecklist);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.taskChecklist);
});
```

## ListTaskCommentsByTask
You can execute the `ListTaskCommentsByTask` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTaskCommentsByTask(vars: ListTaskCommentsByTaskVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskCommentsByTaskData, ListTaskCommentsByTaskVariables>;

interface ListTaskCommentsByTaskRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTaskCommentsByTaskVariables): QueryRef<ListTaskCommentsByTaskData, ListTaskCommentsByTaskVariables>;
}
export const listTaskCommentsByTaskRef: ListTaskCommentsByTaskRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTaskCommentsByTask(dc: DataConnect, vars: ListTaskCommentsByTaskVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskCommentsByTaskData, ListTaskCommentsByTaskVariables>;

interface ListTaskCommentsByTaskRef {
  ...
  (dc: DataConnect, vars: ListTaskCommentsByTaskVariables): QueryRef<ListTaskCommentsByTaskData, ListTaskCommentsByTaskVariables>;
}
export const listTaskCommentsByTaskRef: ListTaskCommentsByTaskRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTaskCommentsByTaskRef:
```typescript
const name = listTaskCommentsByTaskRef.operationName;
console.log(name);
```

### Variables
The `ListTaskCommentsByTask` query requires an argument of type `ListTaskCommentsByTaskVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListTaskCommentsByTaskVariables {
  taskId: UUIDString;
}
```
### Return Type
Recall that executing the `ListTaskCommentsByTask` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTaskCommentsByTaskData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTaskCommentsByTaskData {
  taskComments: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId: UUIDString;
    authorId: UUIDString;
    parentId?: UUIDString | null;
    body: string;
    mentionUserIds?: UUIDString[] | null;
    editedAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & TaskComment_Key)[];
}
```
### Using `ListTaskCommentsByTask`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTaskCommentsByTask, ListTaskCommentsByTaskVariables } from '@strata/dataconnect-web';

// The `ListTaskCommentsByTask` query requires an argument of type `ListTaskCommentsByTaskVariables`:
const listTaskCommentsByTaskVars: ListTaskCommentsByTaskVariables = {
  taskId: ..., 
};

// Call the `listTaskCommentsByTask()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTaskCommentsByTask(listTaskCommentsByTaskVars);
// Variables can be defined inline as well.
const { data } = await listTaskCommentsByTask({ taskId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTaskCommentsByTask(dataConnect, listTaskCommentsByTaskVars);

console.log(data.taskComments);

// Or, you can use the `Promise` API.
listTaskCommentsByTask(listTaskCommentsByTaskVars).then((response) => {
  const data = response.data;
  console.log(data.taskComments);
});
```

### Using `ListTaskCommentsByTask`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTaskCommentsByTaskRef, ListTaskCommentsByTaskVariables } from '@strata/dataconnect-web';

// The `ListTaskCommentsByTask` query requires an argument of type `ListTaskCommentsByTaskVariables`:
const listTaskCommentsByTaskVars: ListTaskCommentsByTaskVariables = {
  taskId: ..., 
};

// Call the `listTaskCommentsByTaskRef()` function to get a reference to the query.
const ref = listTaskCommentsByTaskRef(listTaskCommentsByTaskVars);
// Variables can be defined inline as well.
const ref = listTaskCommentsByTaskRef({ taskId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTaskCommentsByTaskRef(dataConnect, listTaskCommentsByTaskVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.taskComments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.taskComments);
});
```

## ListTaskCommentsByOrg
You can execute the `ListTaskCommentsByOrg` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listTaskCommentsByOrg(vars: ListTaskCommentsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskCommentsByOrgData, ListTaskCommentsByOrgVariables>;

interface ListTaskCommentsByOrgRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListTaskCommentsByOrgVariables): QueryRef<ListTaskCommentsByOrgData, ListTaskCommentsByOrgVariables>;
}
export const listTaskCommentsByOrgRef: ListTaskCommentsByOrgRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listTaskCommentsByOrg(dc: DataConnect, vars: ListTaskCommentsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListTaskCommentsByOrgData, ListTaskCommentsByOrgVariables>;

interface ListTaskCommentsByOrgRef {
  ...
  (dc: DataConnect, vars: ListTaskCommentsByOrgVariables): QueryRef<ListTaskCommentsByOrgData, ListTaskCommentsByOrgVariables>;
}
export const listTaskCommentsByOrgRef: ListTaskCommentsByOrgRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listTaskCommentsByOrgRef:
```typescript
const name = listTaskCommentsByOrgRef.operationName;
console.log(name);
```

### Variables
The `ListTaskCommentsByOrg` query requires an argument of type `ListTaskCommentsByOrgVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListTaskCommentsByOrgVariables {
  organizationId: UUIDString;
}
```
### Return Type
Recall that executing the `ListTaskCommentsByOrg` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListTaskCommentsByOrgData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListTaskCommentsByOrgData {
  taskComments: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId: UUIDString;
    authorId: UUIDString;
    parentId?: UUIDString | null;
    body: string;
    mentionUserIds?: UUIDString[] | null;
    editedAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
    updatedAt: TimestampString;
  } & TaskComment_Key)[];
}
```
### Using `ListTaskCommentsByOrg`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listTaskCommentsByOrg, ListTaskCommentsByOrgVariables } from '@strata/dataconnect-web';

// The `ListTaskCommentsByOrg` query requires an argument of type `ListTaskCommentsByOrgVariables`:
const listTaskCommentsByOrgVars: ListTaskCommentsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listTaskCommentsByOrg()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listTaskCommentsByOrg(listTaskCommentsByOrgVars);
// Variables can be defined inline as well.
const { data } = await listTaskCommentsByOrg({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listTaskCommentsByOrg(dataConnect, listTaskCommentsByOrgVars);

console.log(data.taskComments);

// Or, you can use the `Promise` API.
listTaskCommentsByOrg(listTaskCommentsByOrgVars).then((response) => {
  const data = response.data;
  console.log(data.taskComments);
});
```

### Using `ListTaskCommentsByOrg`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listTaskCommentsByOrgRef, ListTaskCommentsByOrgVariables } from '@strata/dataconnect-web';

// The `ListTaskCommentsByOrg` query requires an argument of type `ListTaskCommentsByOrgVariables`:
const listTaskCommentsByOrgVars: ListTaskCommentsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listTaskCommentsByOrgRef()` function to get a reference to the query.
const ref = listTaskCommentsByOrgRef(listTaskCommentsByOrgVars);
// Variables can be defined inline as well.
const ref = listTaskCommentsByOrgRef({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listTaskCommentsByOrgRef(dataConnect, listTaskCommentsByOrgVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.taskComments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.taskComments);
});
```

## GetTaskCommentById
You can execute the `GetTaskCommentById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getTaskCommentById(vars: GetTaskCommentByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskCommentByIdData, GetTaskCommentByIdVariables>;

interface GetTaskCommentByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetTaskCommentByIdVariables): QueryRef<GetTaskCommentByIdData, GetTaskCommentByIdVariables>;
}
export const getTaskCommentByIdRef: GetTaskCommentByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getTaskCommentById(dc: DataConnect, vars: GetTaskCommentByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetTaskCommentByIdData, GetTaskCommentByIdVariables>;

interface GetTaskCommentByIdRef {
  ...
  (dc: DataConnect, vars: GetTaskCommentByIdVariables): QueryRef<GetTaskCommentByIdData, GetTaskCommentByIdVariables>;
}
export const getTaskCommentByIdRef: GetTaskCommentByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getTaskCommentByIdRef:
```typescript
const name = getTaskCommentByIdRef.operationName;
console.log(name);
```

### Variables
The `GetTaskCommentById` query requires an argument of type `GetTaskCommentByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetTaskCommentByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetTaskCommentById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetTaskCommentByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetTaskCommentByIdData {
  taskComment?: {
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId: UUIDString;
    authorId: UUIDString;
    parentId?: UUIDString | null;
    body: string;
    mentionUserIds?: UUIDString[] | null;
    editedAt?: TimestampString | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
  } & TaskComment_Key;
}
```
### Using `GetTaskCommentById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getTaskCommentById, GetTaskCommentByIdVariables } from '@strata/dataconnect-web';

// The `GetTaskCommentById` query requires an argument of type `GetTaskCommentByIdVariables`:
const getTaskCommentByIdVars: GetTaskCommentByIdVariables = {
  id: ..., 
};

// Call the `getTaskCommentById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getTaskCommentById(getTaskCommentByIdVars);
// Variables can be defined inline as well.
const { data } = await getTaskCommentById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getTaskCommentById(dataConnect, getTaskCommentByIdVars);

console.log(data.taskComment);

// Or, you can use the `Promise` API.
getTaskCommentById(getTaskCommentByIdVars).then((response) => {
  const data = response.data;
  console.log(data.taskComment);
});
```

### Using `GetTaskCommentById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getTaskCommentByIdRef, GetTaskCommentByIdVariables } from '@strata/dataconnect-web';

// The `GetTaskCommentById` query requires an argument of type `GetTaskCommentByIdVariables`:
const getTaskCommentByIdVars: GetTaskCommentByIdVariables = {
  id: ..., 
};

// Call the `getTaskCommentByIdRef()` function to get a reference to the query.
const ref = getTaskCommentByIdRef(getTaskCommentByIdVars);
// Variables can be defined inline as well.
const ref = getTaskCommentByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getTaskCommentByIdRef(dataConnect, getTaskCommentByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.taskComment);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.taskComment);
});
```

## ListAttachmentsByOrg
You can execute the `ListAttachmentsByOrg` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listAttachmentsByOrg(vars: ListAttachmentsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListAttachmentsByOrgData, ListAttachmentsByOrgVariables>;

interface ListAttachmentsByOrgRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListAttachmentsByOrgVariables): QueryRef<ListAttachmentsByOrgData, ListAttachmentsByOrgVariables>;
}
export const listAttachmentsByOrgRef: ListAttachmentsByOrgRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listAttachmentsByOrg(dc: DataConnect, vars: ListAttachmentsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListAttachmentsByOrgData, ListAttachmentsByOrgVariables>;

interface ListAttachmentsByOrgRef {
  ...
  (dc: DataConnect, vars: ListAttachmentsByOrgVariables): QueryRef<ListAttachmentsByOrgData, ListAttachmentsByOrgVariables>;
}
export const listAttachmentsByOrgRef: ListAttachmentsByOrgRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listAttachmentsByOrgRef:
```typescript
const name = listAttachmentsByOrgRef.operationName;
console.log(name);
```

### Variables
The `ListAttachmentsByOrg` query requires an argument of type `ListAttachmentsByOrgVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListAttachmentsByOrgVariables {
  organizationId: UUIDString;
}
```
### Return Type
Recall that executing the `ListAttachmentsByOrg` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListAttachmentsByOrgData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListAttachmentsByOrgData {
  attachments: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId?: UUIDString | null;
    commentId?: UUIDString | null;
    uploadedById: UUIDString;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    storageProvider: AttachmentStorageProvider;
    storageKey: string;
    url?: string | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Attachment_Key)[];
}
```
### Using `ListAttachmentsByOrg`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listAttachmentsByOrg, ListAttachmentsByOrgVariables } from '@strata/dataconnect-web';

// The `ListAttachmentsByOrg` query requires an argument of type `ListAttachmentsByOrgVariables`:
const listAttachmentsByOrgVars: ListAttachmentsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listAttachmentsByOrg()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listAttachmentsByOrg(listAttachmentsByOrgVars);
// Variables can be defined inline as well.
const { data } = await listAttachmentsByOrg({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listAttachmentsByOrg(dataConnect, listAttachmentsByOrgVars);

console.log(data.attachments);

// Or, you can use the `Promise` API.
listAttachmentsByOrg(listAttachmentsByOrgVars).then((response) => {
  const data = response.data;
  console.log(data.attachments);
});
```

### Using `ListAttachmentsByOrg`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listAttachmentsByOrgRef, ListAttachmentsByOrgVariables } from '@strata/dataconnect-web';

// The `ListAttachmentsByOrg` query requires an argument of type `ListAttachmentsByOrgVariables`:
const listAttachmentsByOrgVars: ListAttachmentsByOrgVariables = {
  organizationId: ..., 
};

// Call the `listAttachmentsByOrgRef()` function to get a reference to the query.
const ref = listAttachmentsByOrgRef(listAttachmentsByOrgVars);
// Variables can be defined inline as well.
const ref = listAttachmentsByOrgRef({ organizationId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listAttachmentsByOrgRef(dataConnect, listAttachmentsByOrgVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.attachments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.attachments);
});
```

## GetAttachmentById
You can execute the `GetAttachmentById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getAttachmentById(vars: GetAttachmentByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetAttachmentByIdData, GetAttachmentByIdVariables>;

interface GetAttachmentByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetAttachmentByIdVariables): QueryRef<GetAttachmentByIdData, GetAttachmentByIdVariables>;
}
export const getAttachmentByIdRef: GetAttachmentByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getAttachmentById(dc: DataConnect, vars: GetAttachmentByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetAttachmentByIdData, GetAttachmentByIdVariables>;

interface GetAttachmentByIdRef {
  ...
  (dc: DataConnect, vars: GetAttachmentByIdVariables): QueryRef<GetAttachmentByIdData, GetAttachmentByIdVariables>;
}
export const getAttachmentByIdRef: GetAttachmentByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getAttachmentByIdRef:
```typescript
const name = getAttachmentByIdRef.operationName;
console.log(name);
```

### Variables
The `GetAttachmentById` query requires an argument of type `GetAttachmentByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetAttachmentByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetAttachmentById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetAttachmentByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetAttachmentByIdData {
  attachment?: {
    id: UUIDString;
    organizationId: UUIDString;
    projectId: UUIDString;
    taskId?: UUIDString | null;
    commentId?: UUIDString | null;
    uploadedById: UUIDString;
    originalName: string;
    mimeType: string;
    sizeBytes: number;
    storageProvider: AttachmentStorageProvider;
    storageKey: string;
    url?: string | null;
    deletedAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Attachment_Key;
}
```
### Using `GetAttachmentById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getAttachmentById, GetAttachmentByIdVariables } from '@strata/dataconnect-web';

// The `GetAttachmentById` query requires an argument of type `GetAttachmentByIdVariables`:
const getAttachmentByIdVars: GetAttachmentByIdVariables = {
  id: ..., 
};

// Call the `getAttachmentById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getAttachmentById(getAttachmentByIdVars);
// Variables can be defined inline as well.
const { data } = await getAttachmentById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getAttachmentById(dataConnect, getAttachmentByIdVars);

console.log(data.attachment);

// Or, you can use the `Promise` API.
getAttachmentById(getAttachmentByIdVars).then((response) => {
  const data = response.data;
  console.log(data.attachment);
});
```

### Using `GetAttachmentById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getAttachmentByIdRef, GetAttachmentByIdVariables } from '@strata/dataconnect-web';

// The `GetAttachmentById` query requires an argument of type `GetAttachmentByIdVariables`:
const getAttachmentByIdVars: GetAttachmentByIdVariables = {
  id: ..., 
};

// Call the `getAttachmentByIdRef()` function to get a reference to the query.
const ref = getAttachmentByIdRef(getAttachmentByIdVars);
// Variables can be defined inline as well.
const ref = getAttachmentByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getAttachmentByIdRef(dataConnect, getAttachmentByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.attachment);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.attachment);
});
```

## ListNotifications
You can execute the `ListNotifications` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listNotifications(vars: ListNotificationsVariables, options?: ExecuteQueryOptions): QueryPromise<ListNotificationsData, ListNotificationsVariables>;

interface ListNotificationsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListNotificationsVariables): QueryRef<ListNotificationsData, ListNotificationsVariables>;
}
export const listNotificationsRef: ListNotificationsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listNotifications(dc: DataConnect, vars: ListNotificationsVariables, options?: ExecuteQueryOptions): QueryPromise<ListNotificationsData, ListNotificationsVariables>;

interface ListNotificationsRef {
  ...
  (dc: DataConnect, vars: ListNotificationsVariables): QueryRef<ListNotificationsData, ListNotificationsVariables>;
}
export const listNotificationsRef: ListNotificationsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listNotificationsRef:
```typescript
const name = listNotificationsRef.operationName;
console.log(name);
```

### Variables
The `ListNotifications` query requires an argument of type `ListNotificationsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListNotificationsVariables {
  organizationId: UUIDString;
  recipientId: UUIDString;
}
```
### Return Type
Recall that executing the `ListNotifications` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListNotificationsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListNotificationsData {
  notifications: ({
    id: UUIDString;
    organizationId: UUIDString;
    recipientId: UUIDString;
    actorId?: UUIDString | null;
    type: NotificationType;
    title: string;
    description: string;
    entityType: NotificationEntityType;
    entityId: string;
    actionUrl?: string | null;
    isRead: boolean;
    readAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Notification_Key)[];
}
```
### Using `ListNotifications`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listNotifications, ListNotificationsVariables } from '@strata/dataconnect-web';

// The `ListNotifications` query requires an argument of type `ListNotificationsVariables`:
const listNotificationsVars: ListNotificationsVariables = {
  organizationId: ..., 
  recipientId: ..., 
};

// Call the `listNotifications()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listNotifications(listNotificationsVars);
// Variables can be defined inline as well.
const { data } = await listNotifications({ organizationId: ..., recipientId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listNotifications(dataConnect, listNotificationsVars);

console.log(data.notifications);

// Or, you can use the `Promise` API.
listNotifications(listNotificationsVars).then((response) => {
  const data = response.data;
  console.log(data.notifications);
});
```

### Using `ListNotifications`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listNotificationsRef, ListNotificationsVariables } from '@strata/dataconnect-web';

// The `ListNotifications` query requires an argument of type `ListNotificationsVariables`:
const listNotificationsVars: ListNotificationsVariables = {
  organizationId: ..., 
  recipientId: ..., 
};

// Call the `listNotificationsRef()` function to get a reference to the query.
const ref = listNotificationsRef(listNotificationsVars);
// Variables can be defined inline as well.
const ref = listNotificationsRef({ organizationId: ..., recipientId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listNotificationsRef(dataConnect, listNotificationsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.notifications);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.notifications);
});
```

## GetNotificationById
You can execute the `GetNotificationById` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getNotificationById(vars: GetNotificationByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetNotificationByIdData, GetNotificationByIdVariables>;

interface GetNotificationByIdRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetNotificationByIdVariables): QueryRef<GetNotificationByIdData, GetNotificationByIdVariables>;
}
export const getNotificationByIdRef: GetNotificationByIdRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getNotificationById(dc: DataConnect, vars: GetNotificationByIdVariables, options?: ExecuteQueryOptions): QueryPromise<GetNotificationByIdData, GetNotificationByIdVariables>;

interface GetNotificationByIdRef {
  ...
  (dc: DataConnect, vars: GetNotificationByIdVariables): QueryRef<GetNotificationByIdData, GetNotificationByIdVariables>;
}
export const getNotificationByIdRef: GetNotificationByIdRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getNotificationByIdRef:
```typescript
const name = getNotificationByIdRef.operationName;
console.log(name);
```

### Variables
The `GetNotificationById` query requires an argument of type `GetNotificationByIdVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetNotificationByIdVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `GetNotificationById` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetNotificationByIdData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetNotificationByIdData {
  notification?: {
    id: UUIDString;
    organizationId: UUIDString;
    recipientId: UUIDString;
    actorId?: UUIDString | null;
    type: NotificationType;
    title: string;
    description: string;
    entityType: NotificationEntityType;
    entityId: string;
    actionUrl?: string | null;
    isRead: boolean;
    readAt?: TimestampString | null;
    createdAt: TimestampString;
  } & Notification_Key;
}
```
### Using `GetNotificationById`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getNotificationById, GetNotificationByIdVariables } from '@strata/dataconnect-web';

// The `GetNotificationById` query requires an argument of type `GetNotificationByIdVariables`:
const getNotificationByIdVars: GetNotificationByIdVariables = {
  id: ..., 
};

// Call the `getNotificationById()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getNotificationById(getNotificationByIdVars);
// Variables can be defined inline as well.
const { data } = await getNotificationById({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getNotificationById(dataConnect, getNotificationByIdVars);

console.log(data.notification);

// Or, you can use the `Promise` API.
getNotificationById(getNotificationByIdVars).then((response) => {
  const data = response.data;
  console.log(data.notification);
});
```

### Using `GetNotificationById`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getNotificationByIdRef, GetNotificationByIdVariables } from '@strata/dataconnect-web';

// The `GetNotificationById` query requires an argument of type `GetNotificationByIdVariables`:
const getNotificationByIdVars: GetNotificationByIdVariables = {
  id: ..., 
};

// Call the `getNotificationByIdRef()` function to get a reference to the query.
const ref = getNotificationByIdRef(getNotificationByIdVars);
// Variables can be defined inline as well.
const ref = getNotificationByIdRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getNotificationByIdRef(dataConnect, getNotificationByIdVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.notification);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.notification);
});
```

## ListActivityLogsByOrg
You can execute the `ListActivityLogsByOrg` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listActivityLogsByOrg(vars: ListActivityLogsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListActivityLogsByOrgData, ListActivityLogsByOrgVariables>;

interface ListActivityLogsByOrgRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListActivityLogsByOrgVariables): QueryRef<ListActivityLogsByOrgData, ListActivityLogsByOrgVariables>;
}
export const listActivityLogsByOrgRef: ListActivityLogsByOrgRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listActivityLogsByOrg(dc: DataConnect, vars: ListActivityLogsByOrgVariables, options?: ExecuteQueryOptions): QueryPromise<ListActivityLogsByOrgData, ListActivityLogsByOrgVariables>;

interface ListActivityLogsByOrgRef {
  ...
  (dc: DataConnect, vars: ListActivityLogsByOrgVariables): QueryRef<ListActivityLogsByOrgData, ListActivityLogsByOrgVariables>;
}
export const listActivityLogsByOrgRef: ListActivityLogsByOrgRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listActivityLogsByOrgRef:
```typescript
const name = listActivityLogsByOrgRef.operationName;
console.log(name);
```

### Variables
The `ListActivityLogsByOrg` query requires an argument of type `ListActivityLogsByOrgVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListActivityLogsByOrgVariables {
  organizationId: UUIDString;
  limit?: number | null;
}
```
### Return Type
Recall that executing the `ListActivityLogsByOrg` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListActivityLogsByOrgData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListActivityLogsByOrgData {
  activityLogs: ({
    id: UUIDString;
    organizationId: UUIDString;
    projectId?: UUIDString | null;
    taskId?: UUIDString | null;
    teamId?: UUIDString | null;
    actorId?: UUIDString | null;
    actionType: string;
    entityType: string;
    entityId: string;
    previousValue?: unknown | null;
    newValue?: unknown | null;
    metadata?: unknown | null;
    createdAt: TimestampString;
  } & ActivityLog_Key)[];
}
```
### Using `ListActivityLogsByOrg`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listActivityLogsByOrg, ListActivityLogsByOrgVariables } from '@strata/dataconnect-web';

// The `ListActivityLogsByOrg` query requires an argument of type `ListActivityLogsByOrgVariables`:
const listActivityLogsByOrgVars: ListActivityLogsByOrgVariables = {
  organizationId: ..., 
  limit: ..., // optional
};

// Call the `listActivityLogsByOrg()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listActivityLogsByOrg(listActivityLogsByOrgVars);
// Variables can be defined inline as well.
const { data } = await listActivityLogsByOrg({ organizationId: ..., limit: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listActivityLogsByOrg(dataConnect, listActivityLogsByOrgVars);

console.log(data.activityLogs);

// Or, you can use the `Promise` API.
listActivityLogsByOrg(listActivityLogsByOrgVars).then((response) => {
  const data = response.data;
  console.log(data.activityLogs);
});
```

### Using `ListActivityLogsByOrg`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listActivityLogsByOrgRef, ListActivityLogsByOrgVariables } from '@strata/dataconnect-web';

// The `ListActivityLogsByOrg` query requires an argument of type `ListActivityLogsByOrgVariables`:
const listActivityLogsByOrgVars: ListActivityLogsByOrgVariables = {
  organizationId: ..., 
  limit: ..., // optional
};

// Call the `listActivityLogsByOrgRef()` function to get a reference to the query.
const ref = listActivityLogsByOrgRef(listActivityLogsByOrgVars);
// Variables can be defined inline as well.
const ref = listActivityLogsByOrgRef({ organizationId: ..., limit: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listActivityLogsByOrgRef(dataConnect, listActivityLogsByOrgVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.activityLogs);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.activityLogs);
});
```

## CountAllProjects
You can execute the `CountAllProjects` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
countAllProjects(options?: ExecuteQueryOptions): QueryPromise<CountAllProjectsData, undefined>;

interface CountAllProjectsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<CountAllProjectsData, undefined>;
}
export const countAllProjectsRef: CountAllProjectsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
countAllProjects(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<CountAllProjectsData, undefined>;

interface CountAllProjectsRef {
  ...
  (dc: DataConnect): QueryRef<CountAllProjectsData, undefined>;
}
export const countAllProjectsRef: CountAllProjectsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the countAllProjectsRef:
```typescript
const name = countAllProjectsRef.operationName;
console.log(name);
```

### Variables
The `CountAllProjects` query has no variables.
### Return Type
Recall that executing the `CountAllProjects` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CountAllProjectsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CountAllProjectsData {
  projects: ({
    id: UUIDString;
  } & Project_Key)[];
}
```
### Using `CountAllProjects`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, countAllProjects } from '@strata/dataconnect-web';


// Call the `countAllProjects()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await countAllProjects();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await countAllProjects(dataConnect);

console.log(data.projects);

// Or, you can use the `Promise` API.
countAllProjects().then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

### Using `CountAllProjects`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, countAllProjectsRef } from '@strata/dataconnect-web';


// Call the `countAllProjectsRef()` function to get a reference to the query.
const ref = countAllProjectsRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = countAllProjectsRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.projects);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.projects);
});
```

## CountAllTasks
You can execute the `CountAllTasks` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
countAllTasks(options?: ExecuteQueryOptions): QueryPromise<CountAllTasksData, undefined>;

interface CountAllTasksRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<CountAllTasksData, undefined>;
}
export const countAllTasksRef: CountAllTasksRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
countAllTasks(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<CountAllTasksData, undefined>;

interface CountAllTasksRef {
  ...
  (dc: DataConnect): QueryRef<CountAllTasksData, undefined>;
}
export const countAllTasksRef: CountAllTasksRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the countAllTasksRef:
```typescript
const name = countAllTasksRef.operationName;
console.log(name);
```

### Variables
The `CountAllTasks` query has no variables.
### Return Type
Recall that executing the `CountAllTasks` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CountAllTasksData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CountAllTasksData {
  tasks: ({
    id: UUIDString;
  } & Task_Key)[];
}
```
### Using `CountAllTasks`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, countAllTasks } from '@strata/dataconnect-web';


// Call the `countAllTasks()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await countAllTasks();

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await countAllTasks(dataConnect);

console.log(data.tasks);

// Or, you can use the `Promise` API.
countAllTasks().then((response) => {
  const data = response.data;
  console.log(data.tasks);
});
```

### Using `CountAllTasks`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, countAllTasksRef } from '@strata/dataconnect-web';


// Call the `countAllTasksRef()` function to get a reference to the query.
const ref = countAllTasksRef();

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = countAllTasksRef(dataConnect);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.tasks);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.tasks);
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

Below are examples of how to use the `strata` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateUser
You can execute the `CreateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface CreateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
}
export const createUserRef: CreateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface CreateUserRef {
  ...
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
}
export const createUserRef: CreateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createUserRef:
```typescript
const name = createUserRef.operationName;
console.log(name);
```

### Variables
The `CreateUser` mutation requires an argument of type `CreateUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateUserVariables {
  name: string;
  email: string;
  passwordHash: string;
  platformRole: PlatformRole;
  isEmailVerified: boolean;
  emailVerificationTokenHash?: string | null;
  emailVerificationExpiresAt?: TimestampString | null;
  notificationPreferences: unknown;
  lastLoginAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `CreateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateUserData {
  user_insert: User_Key;
}
```
### Using `CreateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createUser, CreateUserVariables } from '@strata/dataconnect-web';

// The `CreateUser` mutation requires an argument of type `CreateUserVariables`:
const createUserVars: CreateUserVariables = {
  name: ..., 
  email: ..., 
  passwordHash: ..., 
  platformRole: ..., 
  isEmailVerified: ..., 
  emailVerificationTokenHash: ..., // optional
  emailVerificationExpiresAt: ..., // optional
  notificationPreferences: ..., 
  lastLoginAt: ..., // optional
};

// Call the `createUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createUser(createUserVars);
// Variables can be defined inline as well.
const { data } = await createUser({ name: ..., email: ..., passwordHash: ..., platformRole: ..., isEmailVerified: ..., emailVerificationTokenHash: ..., emailVerificationExpiresAt: ..., notificationPreferences: ..., lastLoginAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createUser(dataConnect, createUserVars);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
createUser(createUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

### Using `CreateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createUserRef, CreateUserVariables } from '@strata/dataconnect-web';

// The `CreateUser` mutation requires an argument of type `CreateUserVariables`:
const createUserVars: CreateUserVariables = {
  name: ..., 
  email: ..., 
  passwordHash: ..., 
  platformRole: ..., 
  isEmailVerified: ..., 
  emailVerificationTokenHash: ..., // optional
  emailVerificationExpiresAt: ..., // optional
  notificationPreferences: ..., 
  lastLoginAt: ..., // optional
};

// Call the `createUserRef()` function to get a reference to the mutation.
const ref = createUserRef(createUserVars);
// Variables can be defined inline as well.
const ref = createUserRef({ name: ..., email: ..., passwordHash: ..., platformRole: ..., isEmailVerified: ..., emailVerificationTokenHash: ..., emailVerificationExpiresAt: ..., notificationPreferences: ..., lastLoginAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createUserRef(dataConnect, createUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_insert);
});
```

## UpdateUser
You can execute the `UpdateUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateUser(vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateUser(dc: DataConnect, vars: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface UpdateUserRef {
  ...
  (dc: DataConnect, vars: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
}
export const updateUserRef: UpdateUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateUserRef:
```typescript
const name = updateUserRef.operationName;
console.log(name);
```

### Variables
The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateUserVariables {
  id: UUIDString;
  name?: string | null;
  passwordHash?: string | null;
  avatarUrl?: string | null;
  avatarStorageKey?: string | null;
  jobTitle?: string | null;
  bio?: string | null;
  isEmailVerified?: boolean | null;
  emailVerificationTokenHash?: string | null;
  emailVerificationExpiresAt?: TimestampString | null;
  passwordResetTokenHash?: string | null;
  passwordResetExpiresAt?: TimestampString | null;
  notificationPreferences?: unknown | null;
  lastLoginAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `UpdateUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateUserData {
  user_update?: User_Key | null;
}
```
### Using `UpdateUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateUser, UpdateUserVariables } from '@strata/dataconnect-web';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  id: ..., 
  name: ..., // optional
  passwordHash: ..., // optional
  avatarUrl: ..., // optional
  avatarStorageKey: ..., // optional
  jobTitle: ..., // optional
  bio: ..., // optional
  isEmailVerified: ..., // optional
  emailVerificationTokenHash: ..., // optional
  emailVerificationExpiresAt: ..., // optional
  passwordResetTokenHash: ..., // optional
  passwordResetExpiresAt: ..., // optional
  notificationPreferences: ..., // optional
  lastLoginAt: ..., // optional
};

// Call the `updateUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateUser(updateUserVars);
// Variables can be defined inline as well.
const { data } = await updateUser({ id: ..., name: ..., passwordHash: ..., avatarUrl: ..., avatarStorageKey: ..., jobTitle: ..., bio: ..., isEmailVerified: ..., emailVerificationTokenHash: ..., emailVerificationExpiresAt: ..., passwordResetTokenHash: ..., passwordResetExpiresAt: ..., notificationPreferences: ..., lastLoginAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateUser(dataConnect, updateUserVars);

console.log(data.user_update);

// Or, you can use the `Promise` API.
updateUser(updateUserVars).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

### Using `UpdateUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateUserRef, UpdateUserVariables } from '@strata/dataconnect-web';

// The `UpdateUser` mutation requires an argument of type `UpdateUserVariables`:
const updateUserVars: UpdateUserVariables = {
  id: ..., 
  name: ..., // optional
  passwordHash: ..., // optional
  avatarUrl: ..., // optional
  avatarStorageKey: ..., // optional
  jobTitle: ..., // optional
  bio: ..., // optional
  isEmailVerified: ..., // optional
  emailVerificationTokenHash: ..., // optional
  emailVerificationExpiresAt: ..., // optional
  passwordResetTokenHash: ..., // optional
  passwordResetExpiresAt: ..., // optional
  notificationPreferences: ..., // optional
  lastLoginAt: ..., // optional
};

// Call the `updateUserRef()` function to get a reference to the mutation.
const ref = updateUserRef(updateUserVars);
// Variables can be defined inline as well.
const ref = updateUserRef({ id: ..., name: ..., passwordHash: ..., avatarUrl: ..., avatarStorageKey: ..., jobTitle: ..., bio: ..., isEmailVerified: ..., emailVerificationTokenHash: ..., emailVerificationExpiresAt: ..., passwordResetTokenHash: ..., passwordResetExpiresAt: ..., notificationPreferences: ..., lastLoginAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateUserRef(dataConnect, updateUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.user_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.user_update);
});
```

## CreateRefreshToken
You can execute the `CreateRefreshToken` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createRefreshToken(vars: CreateRefreshTokenVariables): MutationPromise<CreateRefreshTokenData, CreateRefreshTokenVariables>;

interface CreateRefreshTokenRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateRefreshTokenVariables): MutationRef<CreateRefreshTokenData, CreateRefreshTokenVariables>;
}
export const createRefreshTokenRef: CreateRefreshTokenRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createRefreshToken(dc: DataConnect, vars: CreateRefreshTokenVariables): MutationPromise<CreateRefreshTokenData, CreateRefreshTokenVariables>;

interface CreateRefreshTokenRef {
  ...
  (dc: DataConnect, vars: CreateRefreshTokenVariables): MutationRef<CreateRefreshTokenData, CreateRefreshTokenVariables>;
}
export const createRefreshTokenRef: CreateRefreshTokenRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createRefreshTokenRef:
```typescript
const name = createRefreshTokenRef.operationName;
console.log(name);
```

### Variables
The `CreateRefreshToken` mutation requires an argument of type `CreateRefreshTokenVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateRefreshTokenVariables {
  userId: UUIDString;
  familyId: string;
  tokenHash: string;
  expiresAt: TimestampString;
  userAgent?: string | null;
  ipAddress?: string | null;
}
```
### Return Type
Recall that executing the `CreateRefreshToken` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateRefreshTokenData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateRefreshTokenData {
  refreshToken_insert: RefreshToken_Key;
}
```
### Using `CreateRefreshToken`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createRefreshToken, CreateRefreshTokenVariables } from '@strata/dataconnect-web';

// The `CreateRefreshToken` mutation requires an argument of type `CreateRefreshTokenVariables`:
const createRefreshTokenVars: CreateRefreshTokenVariables = {
  userId: ..., 
  familyId: ..., 
  tokenHash: ..., 
  expiresAt: ..., 
  userAgent: ..., // optional
  ipAddress: ..., // optional
};

// Call the `createRefreshToken()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createRefreshToken(createRefreshTokenVars);
// Variables can be defined inline as well.
const { data } = await createRefreshToken({ userId: ..., familyId: ..., tokenHash: ..., expiresAt: ..., userAgent: ..., ipAddress: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createRefreshToken(dataConnect, createRefreshTokenVars);

console.log(data.refreshToken_insert);

// Or, you can use the `Promise` API.
createRefreshToken(createRefreshTokenVars).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_insert);
});
```

### Using `CreateRefreshToken`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createRefreshTokenRef, CreateRefreshTokenVariables } from '@strata/dataconnect-web';

// The `CreateRefreshToken` mutation requires an argument of type `CreateRefreshTokenVariables`:
const createRefreshTokenVars: CreateRefreshTokenVariables = {
  userId: ..., 
  familyId: ..., 
  tokenHash: ..., 
  expiresAt: ..., 
  userAgent: ..., // optional
  ipAddress: ..., // optional
};

// Call the `createRefreshTokenRef()` function to get a reference to the mutation.
const ref = createRefreshTokenRef(createRefreshTokenVars);
// Variables can be defined inline as well.
const ref = createRefreshTokenRef({ userId: ..., familyId: ..., tokenHash: ..., expiresAt: ..., userAgent: ..., ipAddress: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createRefreshTokenRef(dataConnect, createRefreshTokenVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.refreshToken_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_insert);
});
```

## RevokeRefreshToken
You can execute the `RevokeRefreshToken` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
revokeRefreshToken(vars: RevokeRefreshTokenVariables): MutationPromise<RevokeRefreshTokenData, RevokeRefreshTokenVariables>;

interface RevokeRefreshTokenRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RevokeRefreshTokenVariables): MutationRef<RevokeRefreshTokenData, RevokeRefreshTokenVariables>;
}
export const revokeRefreshTokenRef: RevokeRefreshTokenRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
revokeRefreshToken(dc: DataConnect, vars: RevokeRefreshTokenVariables): MutationPromise<RevokeRefreshTokenData, RevokeRefreshTokenVariables>;

interface RevokeRefreshTokenRef {
  ...
  (dc: DataConnect, vars: RevokeRefreshTokenVariables): MutationRef<RevokeRefreshTokenData, RevokeRefreshTokenVariables>;
}
export const revokeRefreshTokenRef: RevokeRefreshTokenRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the revokeRefreshTokenRef:
```typescript
const name = revokeRefreshTokenRef.operationName;
console.log(name);
```

### Variables
The `RevokeRefreshToken` mutation requires an argument of type `RevokeRefreshTokenVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RevokeRefreshTokenVariables {
  id: UUIDString;
  revokedAt: TimestampString;
  replacedByHash?: string | null;
}
```
### Return Type
Recall that executing the `RevokeRefreshToken` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RevokeRefreshTokenData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RevokeRefreshTokenData {
  refreshToken_update?: RefreshToken_Key | null;
}
```
### Using `RevokeRefreshToken`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, revokeRefreshToken, RevokeRefreshTokenVariables } from '@strata/dataconnect-web';

// The `RevokeRefreshToken` mutation requires an argument of type `RevokeRefreshTokenVariables`:
const revokeRefreshTokenVars: RevokeRefreshTokenVariables = {
  id: ..., 
  revokedAt: ..., 
  replacedByHash: ..., // optional
};

// Call the `revokeRefreshToken()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await revokeRefreshToken(revokeRefreshTokenVars);
// Variables can be defined inline as well.
const { data } = await revokeRefreshToken({ id: ..., revokedAt: ..., replacedByHash: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await revokeRefreshToken(dataConnect, revokeRefreshTokenVars);

console.log(data.refreshToken_update);

// Or, you can use the `Promise` API.
revokeRefreshToken(revokeRefreshTokenVars).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_update);
});
```

### Using `RevokeRefreshToken`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, revokeRefreshTokenRef, RevokeRefreshTokenVariables } from '@strata/dataconnect-web';

// The `RevokeRefreshToken` mutation requires an argument of type `RevokeRefreshTokenVariables`:
const revokeRefreshTokenVars: RevokeRefreshTokenVariables = {
  id: ..., 
  revokedAt: ..., 
  replacedByHash: ..., // optional
};

// Call the `revokeRefreshTokenRef()` function to get a reference to the mutation.
const ref = revokeRefreshTokenRef(revokeRefreshTokenVars);
// Variables can be defined inline as well.
const ref = revokeRefreshTokenRef({ id: ..., revokedAt: ..., replacedByHash: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = revokeRefreshTokenRef(dataConnect, revokeRefreshTokenVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.refreshToken_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_update);
});
```

## RevokeRefreshTokenIfActive
You can execute the `RevokeRefreshTokenIfActive` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
revokeRefreshTokenIfActive(vars: RevokeRefreshTokenIfActiveVariables): MutationPromise<RevokeRefreshTokenIfActiveData, RevokeRefreshTokenIfActiveVariables>;

interface RevokeRefreshTokenIfActiveRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RevokeRefreshTokenIfActiveVariables): MutationRef<RevokeRefreshTokenIfActiveData, RevokeRefreshTokenIfActiveVariables>;
}
export const revokeRefreshTokenIfActiveRef: RevokeRefreshTokenIfActiveRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
revokeRefreshTokenIfActive(dc: DataConnect, vars: RevokeRefreshTokenIfActiveVariables): MutationPromise<RevokeRefreshTokenIfActiveData, RevokeRefreshTokenIfActiveVariables>;

interface RevokeRefreshTokenIfActiveRef {
  ...
  (dc: DataConnect, vars: RevokeRefreshTokenIfActiveVariables): MutationRef<RevokeRefreshTokenIfActiveData, RevokeRefreshTokenIfActiveVariables>;
}
export const revokeRefreshTokenIfActiveRef: RevokeRefreshTokenIfActiveRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the revokeRefreshTokenIfActiveRef:
```typescript
const name = revokeRefreshTokenIfActiveRef.operationName;
console.log(name);
```

### Variables
The `RevokeRefreshTokenIfActive` mutation requires an argument of type `RevokeRefreshTokenIfActiveVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RevokeRefreshTokenIfActiveVariables {
  id: UUIDString;
  revokedAt: TimestampString;
  replacedByHash: string;
}
```
### Return Type
Recall that executing the `RevokeRefreshTokenIfActive` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RevokeRefreshTokenIfActiveData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RevokeRefreshTokenIfActiveData {
  refreshToken_updateMany: number;
}
```
### Using `RevokeRefreshTokenIfActive`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, revokeRefreshTokenIfActive, RevokeRefreshTokenIfActiveVariables } from '@strata/dataconnect-web';

// The `RevokeRefreshTokenIfActive` mutation requires an argument of type `RevokeRefreshTokenIfActiveVariables`:
const revokeRefreshTokenIfActiveVars: RevokeRefreshTokenIfActiveVariables = {
  id: ..., 
  revokedAt: ..., 
  replacedByHash: ..., 
};

// Call the `revokeRefreshTokenIfActive()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await revokeRefreshTokenIfActive(revokeRefreshTokenIfActiveVars);
// Variables can be defined inline as well.
const { data } = await revokeRefreshTokenIfActive({ id: ..., revokedAt: ..., replacedByHash: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await revokeRefreshTokenIfActive(dataConnect, revokeRefreshTokenIfActiveVars);

console.log(data.refreshToken_updateMany);

// Or, you can use the `Promise` API.
revokeRefreshTokenIfActive(revokeRefreshTokenIfActiveVars).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_updateMany);
});
```

### Using `RevokeRefreshTokenIfActive`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, revokeRefreshTokenIfActiveRef, RevokeRefreshTokenIfActiveVariables } from '@strata/dataconnect-web';

// The `RevokeRefreshTokenIfActive` mutation requires an argument of type `RevokeRefreshTokenIfActiveVariables`:
const revokeRefreshTokenIfActiveVars: RevokeRefreshTokenIfActiveVariables = {
  id: ..., 
  revokedAt: ..., 
  replacedByHash: ..., 
};

// Call the `revokeRefreshTokenIfActiveRef()` function to get a reference to the mutation.
const ref = revokeRefreshTokenIfActiveRef(revokeRefreshTokenIfActiveVars);
// Variables can be defined inline as well.
const ref = revokeRefreshTokenIfActiveRef({ id: ..., revokedAt: ..., replacedByHash: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = revokeRefreshTokenIfActiveRef(dataConnect, revokeRefreshTokenIfActiveVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.refreshToken_updateMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_updateMany);
});
```

## RevokeRefreshTokenFamily
You can execute the `RevokeRefreshTokenFamily` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
revokeRefreshTokenFamily(vars: RevokeRefreshTokenFamilyVariables): MutationPromise<RevokeRefreshTokenFamilyData, RevokeRefreshTokenFamilyVariables>;

interface RevokeRefreshTokenFamilyRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RevokeRefreshTokenFamilyVariables): MutationRef<RevokeRefreshTokenFamilyData, RevokeRefreshTokenFamilyVariables>;
}
export const revokeRefreshTokenFamilyRef: RevokeRefreshTokenFamilyRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
revokeRefreshTokenFamily(dc: DataConnect, vars: RevokeRefreshTokenFamilyVariables): MutationPromise<RevokeRefreshTokenFamilyData, RevokeRefreshTokenFamilyVariables>;

interface RevokeRefreshTokenFamilyRef {
  ...
  (dc: DataConnect, vars: RevokeRefreshTokenFamilyVariables): MutationRef<RevokeRefreshTokenFamilyData, RevokeRefreshTokenFamilyVariables>;
}
export const revokeRefreshTokenFamilyRef: RevokeRefreshTokenFamilyRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the revokeRefreshTokenFamilyRef:
```typescript
const name = revokeRefreshTokenFamilyRef.operationName;
console.log(name);
```

### Variables
The `RevokeRefreshTokenFamily` mutation requires an argument of type `RevokeRefreshTokenFamilyVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RevokeRefreshTokenFamilyVariables {
  familyId: string;
  revokedAt: TimestampString;
}
```
### Return Type
Recall that executing the `RevokeRefreshTokenFamily` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RevokeRefreshTokenFamilyData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RevokeRefreshTokenFamilyData {
  refreshToken_updateMany: number;
}
```
### Using `RevokeRefreshTokenFamily`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, revokeRefreshTokenFamily, RevokeRefreshTokenFamilyVariables } from '@strata/dataconnect-web';

// The `RevokeRefreshTokenFamily` mutation requires an argument of type `RevokeRefreshTokenFamilyVariables`:
const revokeRefreshTokenFamilyVars: RevokeRefreshTokenFamilyVariables = {
  familyId: ..., 
  revokedAt: ..., 
};

// Call the `revokeRefreshTokenFamily()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await revokeRefreshTokenFamily(revokeRefreshTokenFamilyVars);
// Variables can be defined inline as well.
const { data } = await revokeRefreshTokenFamily({ familyId: ..., revokedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await revokeRefreshTokenFamily(dataConnect, revokeRefreshTokenFamilyVars);

console.log(data.refreshToken_updateMany);

// Or, you can use the `Promise` API.
revokeRefreshTokenFamily(revokeRefreshTokenFamilyVars).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_updateMany);
});
```

### Using `RevokeRefreshTokenFamily`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, revokeRefreshTokenFamilyRef, RevokeRefreshTokenFamilyVariables } from '@strata/dataconnect-web';

// The `RevokeRefreshTokenFamily` mutation requires an argument of type `RevokeRefreshTokenFamilyVariables`:
const revokeRefreshTokenFamilyVars: RevokeRefreshTokenFamilyVariables = {
  familyId: ..., 
  revokedAt: ..., 
};

// Call the `revokeRefreshTokenFamilyRef()` function to get a reference to the mutation.
const ref = revokeRefreshTokenFamilyRef(revokeRefreshTokenFamilyVars);
// Variables can be defined inline as well.
const ref = revokeRefreshTokenFamilyRef({ familyId: ..., revokedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = revokeRefreshTokenFamilyRef(dataConnect, revokeRefreshTokenFamilyVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.refreshToken_updateMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_updateMany);
});
```

## RevokeRefreshTokenByHash
You can execute the `RevokeRefreshTokenByHash` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
revokeRefreshTokenByHash(vars: RevokeRefreshTokenByHashVariables): MutationPromise<RevokeRefreshTokenByHashData, RevokeRefreshTokenByHashVariables>;

interface RevokeRefreshTokenByHashRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RevokeRefreshTokenByHashVariables): MutationRef<RevokeRefreshTokenByHashData, RevokeRefreshTokenByHashVariables>;
}
export const revokeRefreshTokenByHashRef: RevokeRefreshTokenByHashRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
revokeRefreshTokenByHash(dc: DataConnect, vars: RevokeRefreshTokenByHashVariables): MutationPromise<RevokeRefreshTokenByHashData, RevokeRefreshTokenByHashVariables>;

interface RevokeRefreshTokenByHashRef {
  ...
  (dc: DataConnect, vars: RevokeRefreshTokenByHashVariables): MutationRef<RevokeRefreshTokenByHashData, RevokeRefreshTokenByHashVariables>;
}
export const revokeRefreshTokenByHashRef: RevokeRefreshTokenByHashRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the revokeRefreshTokenByHashRef:
```typescript
const name = revokeRefreshTokenByHashRef.operationName;
console.log(name);
```

### Variables
The `RevokeRefreshTokenByHash` mutation requires an argument of type `RevokeRefreshTokenByHashVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RevokeRefreshTokenByHashVariables {
  tokenHash: string;
  revokedAt: TimestampString;
}
```
### Return Type
Recall that executing the `RevokeRefreshTokenByHash` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RevokeRefreshTokenByHashData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RevokeRefreshTokenByHashData {
  refreshToken_updateMany: number;
}
```
### Using `RevokeRefreshTokenByHash`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, revokeRefreshTokenByHash, RevokeRefreshTokenByHashVariables } from '@strata/dataconnect-web';

// The `RevokeRefreshTokenByHash` mutation requires an argument of type `RevokeRefreshTokenByHashVariables`:
const revokeRefreshTokenByHashVars: RevokeRefreshTokenByHashVariables = {
  tokenHash: ..., 
  revokedAt: ..., 
};

// Call the `revokeRefreshTokenByHash()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await revokeRefreshTokenByHash(revokeRefreshTokenByHashVars);
// Variables can be defined inline as well.
const { data } = await revokeRefreshTokenByHash({ tokenHash: ..., revokedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await revokeRefreshTokenByHash(dataConnect, revokeRefreshTokenByHashVars);

console.log(data.refreshToken_updateMany);

// Or, you can use the `Promise` API.
revokeRefreshTokenByHash(revokeRefreshTokenByHashVars).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_updateMany);
});
```

### Using `RevokeRefreshTokenByHash`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, revokeRefreshTokenByHashRef, RevokeRefreshTokenByHashVariables } from '@strata/dataconnect-web';

// The `RevokeRefreshTokenByHash` mutation requires an argument of type `RevokeRefreshTokenByHashVariables`:
const revokeRefreshTokenByHashVars: RevokeRefreshTokenByHashVariables = {
  tokenHash: ..., 
  revokedAt: ..., 
};

// Call the `revokeRefreshTokenByHashRef()` function to get a reference to the mutation.
const ref = revokeRefreshTokenByHashRef(revokeRefreshTokenByHashVars);
// Variables can be defined inline as well.
const ref = revokeRefreshTokenByHashRef({ tokenHash: ..., revokedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = revokeRefreshTokenByHashRef(dataConnect, revokeRefreshTokenByHashVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.refreshToken_updateMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_updateMany);
});
```

## RevokeAllUserRefreshTokens
You can execute the `RevokeAllUserRefreshTokens` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
revokeAllUserRefreshTokens(vars: RevokeAllUserRefreshTokensVariables): MutationPromise<RevokeAllUserRefreshTokensData, RevokeAllUserRefreshTokensVariables>;

interface RevokeAllUserRefreshTokensRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RevokeAllUserRefreshTokensVariables): MutationRef<RevokeAllUserRefreshTokensData, RevokeAllUserRefreshTokensVariables>;
}
export const revokeAllUserRefreshTokensRef: RevokeAllUserRefreshTokensRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
revokeAllUserRefreshTokens(dc: DataConnect, vars: RevokeAllUserRefreshTokensVariables): MutationPromise<RevokeAllUserRefreshTokensData, RevokeAllUserRefreshTokensVariables>;

interface RevokeAllUserRefreshTokensRef {
  ...
  (dc: DataConnect, vars: RevokeAllUserRefreshTokensVariables): MutationRef<RevokeAllUserRefreshTokensData, RevokeAllUserRefreshTokensVariables>;
}
export const revokeAllUserRefreshTokensRef: RevokeAllUserRefreshTokensRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the revokeAllUserRefreshTokensRef:
```typescript
const name = revokeAllUserRefreshTokensRef.operationName;
console.log(name);
```

### Variables
The `RevokeAllUserRefreshTokens` mutation requires an argument of type `RevokeAllUserRefreshTokensVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RevokeAllUserRefreshTokensVariables {
  userId: UUIDString;
  revokedAt: TimestampString;
}
```
### Return Type
Recall that executing the `RevokeAllUserRefreshTokens` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RevokeAllUserRefreshTokensData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RevokeAllUserRefreshTokensData {
  refreshToken_updateMany: number;
}
```
### Using `RevokeAllUserRefreshTokens`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, revokeAllUserRefreshTokens, RevokeAllUserRefreshTokensVariables } from '@strata/dataconnect-web';

// The `RevokeAllUserRefreshTokens` mutation requires an argument of type `RevokeAllUserRefreshTokensVariables`:
const revokeAllUserRefreshTokensVars: RevokeAllUserRefreshTokensVariables = {
  userId: ..., 
  revokedAt: ..., 
};

// Call the `revokeAllUserRefreshTokens()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await revokeAllUserRefreshTokens(revokeAllUserRefreshTokensVars);
// Variables can be defined inline as well.
const { data } = await revokeAllUserRefreshTokens({ userId: ..., revokedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await revokeAllUserRefreshTokens(dataConnect, revokeAllUserRefreshTokensVars);

console.log(data.refreshToken_updateMany);

// Or, you can use the `Promise` API.
revokeAllUserRefreshTokens(revokeAllUserRefreshTokensVars).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_updateMany);
});
```

### Using `RevokeAllUserRefreshTokens`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, revokeAllUserRefreshTokensRef, RevokeAllUserRefreshTokensVariables } from '@strata/dataconnect-web';

// The `RevokeAllUserRefreshTokens` mutation requires an argument of type `RevokeAllUserRefreshTokensVariables`:
const revokeAllUserRefreshTokensVars: RevokeAllUserRefreshTokensVariables = {
  userId: ..., 
  revokedAt: ..., 
};

// Call the `revokeAllUserRefreshTokensRef()` function to get a reference to the mutation.
const ref = revokeAllUserRefreshTokensRef(revokeAllUserRefreshTokensVars);
// Variables can be defined inline as well.
const ref = revokeAllUserRefreshTokensRef({ userId: ..., revokedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = revokeAllUserRefreshTokensRef(dataConnect, revokeAllUserRefreshTokensVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.refreshToken_updateMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_updateMany);
});
```

## RevokeOtherUserRefreshTokens
You can execute the `RevokeOtherUserRefreshTokens` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
revokeOtherUserRefreshTokens(vars: RevokeOtherUserRefreshTokensVariables): MutationPromise<RevokeOtherUserRefreshTokensData, RevokeOtherUserRefreshTokensVariables>;

interface RevokeOtherUserRefreshTokensRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RevokeOtherUserRefreshTokensVariables): MutationRef<RevokeOtherUserRefreshTokensData, RevokeOtherUserRefreshTokensVariables>;
}
export const revokeOtherUserRefreshTokensRef: RevokeOtherUserRefreshTokensRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
revokeOtherUserRefreshTokens(dc: DataConnect, vars: RevokeOtherUserRefreshTokensVariables): MutationPromise<RevokeOtherUserRefreshTokensData, RevokeOtherUserRefreshTokensVariables>;

interface RevokeOtherUserRefreshTokensRef {
  ...
  (dc: DataConnect, vars: RevokeOtherUserRefreshTokensVariables): MutationRef<RevokeOtherUserRefreshTokensData, RevokeOtherUserRefreshTokensVariables>;
}
export const revokeOtherUserRefreshTokensRef: RevokeOtherUserRefreshTokensRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the revokeOtherUserRefreshTokensRef:
```typescript
const name = revokeOtherUserRefreshTokensRef.operationName;
console.log(name);
```

### Variables
The `RevokeOtherUserRefreshTokens` mutation requires an argument of type `RevokeOtherUserRefreshTokensVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RevokeOtherUserRefreshTokensVariables {
  userId: UUIDString;
  keepId: UUIDString;
  revokedAt: TimestampString;
}
```
### Return Type
Recall that executing the `RevokeOtherUserRefreshTokens` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RevokeOtherUserRefreshTokensData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RevokeOtherUserRefreshTokensData {
  refreshToken_updateMany: number;
}
```
### Using `RevokeOtherUserRefreshTokens`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, revokeOtherUserRefreshTokens, RevokeOtherUserRefreshTokensVariables } from '@strata/dataconnect-web';

// The `RevokeOtherUserRefreshTokens` mutation requires an argument of type `RevokeOtherUserRefreshTokensVariables`:
const revokeOtherUserRefreshTokensVars: RevokeOtherUserRefreshTokensVariables = {
  userId: ..., 
  keepId: ..., 
  revokedAt: ..., 
};

// Call the `revokeOtherUserRefreshTokens()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await revokeOtherUserRefreshTokens(revokeOtherUserRefreshTokensVars);
// Variables can be defined inline as well.
const { data } = await revokeOtherUserRefreshTokens({ userId: ..., keepId: ..., revokedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await revokeOtherUserRefreshTokens(dataConnect, revokeOtherUserRefreshTokensVars);

console.log(data.refreshToken_updateMany);

// Or, you can use the `Promise` API.
revokeOtherUserRefreshTokens(revokeOtherUserRefreshTokensVars).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_updateMany);
});
```

### Using `RevokeOtherUserRefreshTokens`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, revokeOtherUserRefreshTokensRef, RevokeOtherUserRefreshTokensVariables } from '@strata/dataconnect-web';

// The `RevokeOtherUserRefreshTokens` mutation requires an argument of type `RevokeOtherUserRefreshTokensVariables`:
const revokeOtherUserRefreshTokensVars: RevokeOtherUserRefreshTokensVariables = {
  userId: ..., 
  keepId: ..., 
  revokedAt: ..., 
};

// Call the `revokeOtherUserRefreshTokensRef()` function to get a reference to the mutation.
const ref = revokeOtherUserRefreshTokensRef(revokeOtherUserRefreshTokensVars);
// Variables can be defined inline as well.
const ref = revokeOtherUserRefreshTokensRef({ userId: ..., keepId: ..., revokedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = revokeOtherUserRefreshTokensRef(dataConnect, revokeOtherUserRefreshTokensVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.refreshToken_updateMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.refreshToken_updateMany);
});
```

## CreateOrganization
You can execute the `CreateOrganization` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createOrganization(vars: CreateOrganizationVariables): MutationPromise<CreateOrganizationData, CreateOrganizationVariables>;

interface CreateOrganizationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOrganizationVariables): MutationRef<CreateOrganizationData, CreateOrganizationVariables>;
}
export const createOrganizationRef: CreateOrganizationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createOrganization(dc: DataConnect, vars: CreateOrganizationVariables): MutationPromise<CreateOrganizationData, CreateOrganizationVariables>;

interface CreateOrganizationRef {
  ...
  (dc: DataConnect, vars: CreateOrganizationVariables): MutationRef<CreateOrganizationData, CreateOrganizationVariables>;
}
export const createOrganizationRef: CreateOrganizationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createOrganizationRef:
```typescript
const name = createOrganizationRef.operationName;
console.log(name);
```

### Variables
The `CreateOrganization` mutation requires an argument of type `CreateOrganizationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateOrganizationVariables {
  id: UUIDString;
  name: string;
  slug: string;
  description?: string | null;
  ownerId: UUIDString;
  settings: unknown;
}
```
### Return Type
Recall that executing the `CreateOrganization` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateOrganizationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateOrganizationData {
  organization_insert: Organization_Key;
}
```
### Using `CreateOrganization`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createOrganization, CreateOrganizationVariables } from '@strata/dataconnect-web';

// The `CreateOrganization` mutation requires an argument of type `CreateOrganizationVariables`:
const createOrganizationVars: CreateOrganizationVariables = {
  id: ..., 
  name: ..., 
  slug: ..., 
  description: ..., // optional
  ownerId: ..., 
  settings: ..., 
};

// Call the `createOrganization()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createOrganization(createOrganizationVars);
// Variables can be defined inline as well.
const { data } = await createOrganization({ id: ..., name: ..., slug: ..., description: ..., ownerId: ..., settings: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createOrganization(dataConnect, createOrganizationVars);

console.log(data.organization_insert);

// Or, you can use the `Promise` API.
createOrganization(createOrganizationVars).then((response) => {
  const data = response.data;
  console.log(data.organization_insert);
});
```

### Using `CreateOrganization`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createOrganizationRef, CreateOrganizationVariables } from '@strata/dataconnect-web';

// The `CreateOrganization` mutation requires an argument of type `CreateOrganizationVariables`:
const createOrganizationVars: CreateOrganizationVariables = {
  id: ..., 
  name: ..., 
  slug: ..., 
  description: ..., // optional
  ownerId: ..., 
  settings: ..., 
};

// Call the `createOrganizationRef()` function to get a reference to the mutation.
const ref = createOrganizationRef(createOrganizationVars);
// Variables can be defined inline as well.
const ref = createOrganizationRef({ id: ..., name: ..., slug: ..., description: ..., ownerId: ..., settings: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createOrganizationRef(dataConnect, createOrganizationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.organization_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.organization_insert);
});
```

## CreateOrganizationWithOwner
You can execute the `CreateOrganizationWithOwner` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createOrganizationWithOwner(vars: CreateOrganizationWithOwnerVariables): MutationPromise<CreateOrganizationWithOwnerData, CreateOrganizationWithOwnerVariables>;

interface CreateOrganizationWithOwnerRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOrganizationWithOwnerVariables): MutationRef<CreateOrganizationWithOwnerData, CreateOrganizationWithOwnerVariables>;
}
export const createOrganizationWithOwnerRef: CreateOrganizationWithOwnerRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createOrganizationWithOwner(dc: DataConnect, vars: CreateOrganizationWithOwnerVariables): MutationPromise<CreateOrganizationWithOwnerData, CreateOrganizationWithOwnerVariables>;

interface CreateOrganizationWithOwnerRef {
  ...
  (dc: DataConnect, vars: CreateOrganizationWithOwnerVariables): MutationRef<CreateOrganizationWithOwnerData, CreateOrganizationWithOwnerVariables>;
}
export const createOrganizationWithOwnerRef: CreateOrganizationWithOwnerRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createOrganizationWithOwnerRef:
```typescript
const name = createOrganizationWithOwnerRef.operationName;
console.log(name);
```

### Variables
The `CreateOrganizationWithOwner` mutation requires an argument of type `CreateOrganizationWithOwnerVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateOrganizationWithOwnerVariables {
  orgId: UUIDString;
  name: string;
  slug: string;
  description?: string | null;
  ownerId: UUIDString;
  settings: unknown;
}
```
### Return Type
Recall that executing the `CreateOrganizationWithOwner` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateOrganizationWithOwnerData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateOrganizationWithOwnerData {
  organization_insert: Organization_Key;
  organizationMember_insert: OrganizationMember_Key;
}
```
### Using `CreateOrganizationWithOwner`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createOrganizationWithOwner, CreateOrganizationWithOwnerVariables } from '@strata/dataconnect-web';

// The `CreateOrganizationWithOwner` mutation requires an argument of type `CreateOrganizationWithOwnerVariables`:
const createOrganizationWithOwnerVars: CreateOrganizationWithOwnerVariables = {
  orgId: ..., 
  name: ..., 
  slug: ..., 
  description: ..., // optional
  ownerId: ..., 
  settings: ..., 
};

// Call the `createOrganizationWithOwner()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createOrganizationWithOwner(createOrganizationWithOwnerVars);
// Variables can be defined inline as well.
const { data } = await createOrganizationWithOwner({ orgId: ..., name: ..., slug: ..., description: ..., ownerId: ..., settings: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createOrganizationWithOwner(dataConnect, createOrganizationWithOwnerVars);

console.log(data.organization_insert);
console.log(data.organizationMember_insert);

// Or, you can use the `Promise` API.
createOrganizationWithOwner(createOrganizationWithOwnerVars).then((response) => {
  const data = response.data;
  console.log(data.organization_insert);
  console.log(data.organizationMember_insert);
});
```

### Using `CreateOrganizationWithOwner`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createOrganizationWithOwnerRef, CreateOrganizationWithOwnerVariables } from '@strata/dataconnect-web';

// The `CreateOrganizationWithOwner` mutation requires an argument of type `CreateOrganizationWithOwnerVariables`:
const createOrganizationWithOwnerVars: CreateOrganizationWithOwnerVariables = {
  orgId: ..., 
  name: ..., 
  slug: ..., 
  description: ..., // optional
  ownerId: ..., 
  settings: ..., 
};

// Call the `createOrganizationWithOwnerRef()` function to get a reference to the mutation.
const ref = createOrganizationWithOwnerRef(createOrganizationWithOwnerVars);
// Variables can be defined inline as well.
const ref = createOrganizationWithOwnerRef({ orgId: ..., name: ..., slug: ..., description: ..., ownerId: ..., settings: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createOrganizationWithOwnerRef(dataConnect, createOrganizationWithOwnerVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.organization_insert);
console.log(data.organizationMember_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.organization_insert);
  console.log(data.organizationMember_insert);
});
```

## UpdateOrganization
You can execute the `UpdateOrganization` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateOrganization(vars: UpdateOrganizationVariables): MutationPromise<UpdateOrganizationData, UpdateOrganizationVariables>;

interface UpdateOrganizationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOrganizationVariables): MutationRef<UpdateOrganizationData, UpdateOrganizationVariables>;
}
export const updateOrganizationRef: UpdateOrganizationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateOrganization(dc: DataConnect, vars: UpdateOrganizationVariables): MutationPromise<UpdateOrganizationData, UpdateOrganizationVariables>;

interface UpdateOrganizationRef {
  ...
  (dc: DataConnect, vars: UpdateOrganizationVariables): MutationRef<UpdateOrganizationData, UpdateOrganizationVariables>;
}
export const updateOrganizationRef: UpdateOrganizationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateOrganizationRef:
```typescript
const name = updateOrganizationRef.operationName;
console.log(name);
```

### Variables
The `UpdateOrganization` mutation requires an argument of type `UpdateOrganizationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateOrganizationVariables {
  id: UUIDString;
  name?: string | null;
  description?: string | null;
  logoUrl?: string | null;
  logoStorageKey?: string | null;
  settings?: unknown | null;
  deletedAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `UpdateOrganization` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateOrganizationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateOrganizationData {
  organization_update?: Organization_Key | null;
}
```
### Using `UpdateOrganization`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateOrganization, UpdateOrganizationVariables } from '@strata/dataconnect-web';

// The `UpdateOrganization` mutation requires an argument of type `UpdateOrganizationVariables`:
const updateOrganizationVars: UpdateOrganizationVariables = {
  id: ..., 
  name: ..., // optional
  description: ..., // optional
  logoUrl: ..., // optional
  logoStorageKey: ..., // optional
  settings: ..., // optional
  deletedAt: ..., // optional
};

// Call the `updateOrganization()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateOrganization(updateOrganizationVars);
// Variables can be defined inline as well.
const { data } = await updateOrganization({ id: ..., name: ..., description: ..., logoUrl: ..., logoStorageKey: ..., settings: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateOrganization(dataConnect, updateOrganizationVars);

console.log(data.organization_update);

// Or, you can use the `Promise` API.
updateOrganization(updateOrganizationVars).then((response) => {
  const data = response.data;
  console.log(data.organization_update);
});
```

### Using `UpdateOrganization`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateOrganizationRef, UpdateOrganizationVariables } from '@strata/dataconnect-web';

// The `UpdateOrganization` mutation requires an argument of type `UpdateOrganizationVariables`:
const updateOrganizationVars: UpdateOrganizationVariables = {
  id: ..., 
  name: ..., // optional
  description: ..., // optional
  logoUrl: ..., // optional
  logoStorageKey: ..., // optional
  settings: ..., // optional
  deletedAt: ..., // optional
};

// Call the `updateOrganizationRef()` function to get a reference to the mutation.
const ref = updateOrganizationRef(updateOrganizationVars);
// Variables can be defined inline as well.
const ref = updateOrganizationRef({ id: ..., name: ..., description: ..., logoUrl: ..., logoStorageKey: ..., settings: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateOrganizationRef(dataConnect, updateOrganizationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.organization_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.organization_update);
});
```

## CreateOrganizationMember
You can execute the `CreateOrganizationMember` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createOrganizationMember(vars: CreateOrganizationMemberVariables): MutationPromise<CreateOrganizationMemberData, CreateOrganizationMemberVariables>;

interface CreateOrganizationMemberRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateOrganizationMemberVariables): MutationRef<CreateOrganizationMemberData, CreateOrganizationMemberVariables>;
}
export const createOrganizationMemberRef: CreateOrganizationMemberRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createOrganizationMember(dc: DataConnect, vars: CreateOrganizationMemberVariables): MutationPromise<CreateOrganizationMemberData, CreateOrganizationMemberVariables>;

interface CreateOrganizationMemberRef {
  ...
  (dc: DataConnect, vars: CreateOrganizationMemberVariables): MutationRef<CreateOrganizationMemberData, CreateOrganizationMemberVariables>;
}
export const createOrganizationMemberRef: CreateOrganizationMemberRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createOrganizationMemberRef:
```typescript
const name = createOrganizationMemberRef.operationName;
console.log(name);
```

### Variables
The `CreateOrganizationMember` mutation requires an argument of type `CreateOrganizationMemberVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateOrganizationMemberVariables {
  organizationId: UUIDString;
  userId: UUIDString;
  role: OrgRole;
  status: MemberStatus;
  invitedById?: UUIDString | null;
}
```
### Return Type
Recall that executing the `CreateOrganizationMember` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateOrganizationMemberData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateOrganizationMemberData {
  organizationMember_insert: OrganizationMember_Key;
}
```
### Using `CreateOrganizationMember`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createOrganizationMember, CreateOrganizationMemberVariables } from '@strata/dataconnect-web';

// The `CreateOrganizationMember` mutation requires an argument of type `CreateOrganizationMemberVariables`:
const createOrganizationMemberVars: CreateOrganizationMemberVariables = {
  organizationId: ..., 
  userId: ..., 
  role: ..., 
  status: ..., 
  invitedById: ..., // optional
};

// Call the `createOrganizationMember()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createOrganizationMember(createOrganizationMemberVars);
// Variables can be defined inline as well.
const { data } = await createOrganizationMember({ organizationId: ..., userId: ..., role: ..., status: ..., invitedById: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createOrganizationMember(dataConnect, createOrganizationMemberVars);

console.log(data.organizationMember_insert);

// Or, you can use the `Promise` API.
createOrganizationMember(createOrganizationMemberVars).then((response) => {
  const data = response.data;
  console.log(data.organizationMember_insert);
});
```

### Using `CreateOrganizationMember`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createOrganizationMemberRef, CreateOrganizationMemberVariables } from '@strata/dataconnect-web';

// The `CreateOrganizationMember` mutation requires an argument of type `CreateOrganizationMemberVariables`:
const createOrganizationMemberVars: CreateOrganizationMemberVariables = {
  organizationId: ..., 
  userId: ..., 
  role: ..., 
  status: ..., 
  invitedById: ..., // optional
};

// Call the `createOrganizationMemberRef()` function to get a reference to the mutation.
const ref = createOrganizationMemberRef(createOrganizationMemberVars);
// Variables can be defined inline as well.
const ref = createOrganizationMemberRef({ organizationId: ..., userId: ..., role: ..., status: ..., invitedById: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createOrganizationMemberRef(dataConnect, createOrganizationMemberVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.organizationMember_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.organizationMember_insert);
});
```

## UpdateOrganizationMember
You can execute the `UpdateOrganizationMember` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateOrganizationMember(vars: UpdateOrganizationMemberVariables): MutationPromise<UpdateOrganizationMemberData, UpdateOrganizationMemberVariables>;

interface UpdateOrganizationMemberRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateOrganizationMemberVariables): MutationRef<UpdateOrganizationMemberData, UpdateOrganizationMemberVariables>;
}
export const updateOrganizationMemberRef: UpdateOrganizationMemberRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateOrganizationMember(dc: DataConnect, vars: UpdateOrganizationMemberVariables): MutationPromise<UpdateOrganizationMemberData, UpdateOrganizationMemberVariables>;

interface UpdateOrganizationMemberRef {
  ...
  (dc: DataConnect, vars: UpdateOrganizationMemberVariables): MutationRef<UpdateOrganizationMemberData, UpdateOrganizationMemberVariables>;
}
export const updateOrganizationMemberRef: UpdateOrganizationMemberRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateOrganizationMemberRef:
```typescript
const name = updateOrganizationMemberRef.operationName;
console.log(name);
```

### Variables
The `UpdateOrganizationMember` mutation requires an argument of type `UpdateOrganizationMemberVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateOrganizationMemberVariables {
  id: UUIDString;
  role?: OrgRole | null;
  status?: MemberStatus | null;
}
```
### Return Type
Recall that executing the `UpdateOrganizationMember` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateOrganizationMemberData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateOrganizationMemberData {
  organizationMember_update?: OrganizationMember_Key | null;
}
```
### Using `UpdateOrganizationMember`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateOrganizationMember, UpdateOrganizationMemberVariables } from '@strata/dataconnect-web';

// The `UpdateOrganizationMember` mutation requires an argument of type `UpdateOrganizationMemberVariables`:
const updateOrganizationMemberVars: UpdateOrganizationMemberVariables = {
  id: ..., 
  role: ..., // optional
  status: ..., // optional
};

// Call the `updateOrganizationMember()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateOrganizationMember(updateOrganizationMemberVars);
// Variables can be defined inline as well.
const { data } = await updateOrganizationMember({ id: ..., role: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateOrganizationMember(dataConnect, updateOrganizationMemberVars);

console.log(data.organizationMember_update);

// Or, you can use the `Promise` API.
updateOrganizationMember(updateOrganizationMemberVars).then((response) => {
  const data = response.data;
  console.log(data.organizationMember_update);
});
```

### Using `UpdateOrganizationMember`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateOrganizationMemberRef, UpdateOrganizationMemberVariables } from '@strata/dataconnect-web';

// The `UpdateOrganizationMember` mutation requires an argument of type `UpdateOrganizationMemberVariables`:
const updateOrganizationMemberVars: UpdateOrganizationMemberVariables = {
  id: ..., 
  role: ..., // optional
  status: ..., // optional
};

// Call the `updateOrganizationMemberRef()` function to get a reference to the mutation.
const ref = updateOrganizationMemberRef(updateOrganizationMemberVars);
// Variables can be defined inline as well.
const ref = updateOrganizationMemberRef({ id: ..., role: ..., status: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateOrganizationMemberRef(dataConnect, updateOrganizationMemberVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.organizationMember_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.organizationMember_update);
});
```

## DeleteOrganizationMember
You can execute the `DeleteOrganizationMember` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteOrganizationMember(vars: DeleteOrganizationMemberVariables): MutationPromise<DeleteOrganizationMemberData, DeleteOrganizationMemberVariables>;

interface DeleteOrganizationMemberRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteOrganizationMemberVariables): MutationRef<DeleteOrganizationMemberData, DeleteOrganizationMemberVariables>;
}
export const deleteOrganizationMemberRef: DeleteOrganizationMemberRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteOrganizationMember(dc: DataConnect, vars: DeleteOrganizationMemberVariables): MutationPromise<DeleteOrganizationMemberData, DeleteOrganizationMemberVariables>;

interface DeleteOrganizationMemberRef {
  ...
  (dc: DataConnect, vars: DeleteOrganizationMemberVariables): MutationRef<DeleteOrganizationMemberData, DeleteOrganizationMemberVariables>;
}
export const deleteOrganizationMemberRef: DeleteOrganizationMemberRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteOrganizationMemberRef:
```typescript
const name = deleteOrganizationMemberRef.operationName;
console.log(name);
```

### Variables
The `DeleteOrganizationMember` mutation requires an argument of type `DeleteOrganizationMemberVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteOrganizationMemberVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteOrganizationMember` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteOrganizationMemberData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteOrganizationMemberData {
  organizationMember_delete?: OrganizationMember_Key | null;
}
```
### Using `DeleteOrganizationMember`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteOrganizationMember, DeleteOrganizationMemberVariables } from '@strata/dataconnect-web';

// The `DeleteOrganizationMember` mutation requires an argument of type `DeleteOrganizationMemberVariables`:
const deleteOrganizationMemberVars: DeleteOrganizationMemberVariables = {
  id: ..., 
};

// Call the `deleteOrganizationMember()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteOrganizationMember(deleteOrganizationMemberVars);
// Variables can be defined inline as well.
const { data } = await deleteOrganizationMember({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteOrganizationMember(dataConnect, deleteOrganizationMemberVars);

console.log(data.organizationMember_delete);

// Or, you can use the `Promise` API.
deleteOrganizationMember(deleteOrganizationMemberVars).then((response) => {
  const data = response.data;
  console.log(data.organizationMember_delete);
});
```

### Using `DeleteOrganizationMember`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteOrganizationMemberRef, DeleteOrganizationMemberVariables } from '@strata/dataconnect-web';

// The `DeleteOrganizationMember` mutation requires an argument of type `DeleteOrganizationMemberVariables`:
const deleteOrganizationMemberVars: DeleteOrganizationMemberVariables = {
  id: ..., 
};

// Call the `deleteOrganizationMemberRef()` function to get a reference to the mutation.
const ref = deleteOrganizationMemberRef(deleteOrganizationMemberVars);
// Variables can be defined inline as well.
const ref = deleteOrganizationMemberRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteOrganizationMemberRef(dataConnect, deleteOrganizationMemberVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.organizationMember_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.organizationMember_delete);
});
```

## CreateInvitation
You can execute the `CreateInvitation` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createInvitation(vars: CreateInvitationVariables): MutationPromise<CreateInvitationData, CreateInvitationVariables>;

interface CreateInvitationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateInvitationVariables): MutationRef<CreateInvitationData, CreateInvitationVariables>;
}
export const createInvitationRef: CreateInvitationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createInvitation(dc: DataConnect, vars: CreateInvitationVariables): MutationPromise<CreateInvitationData, CreateInvitationVariables>;

interface CreateInvitationRef {
  ...
  (dc: DataConnect, vars: CreateInvitationVariables): MutationRef<CreateInvitationData, CreateInvitationVariables>;
}
export const createInvitationRef: CreateInvitationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createInvitationRef:
```typescript
const name = createInvitationRef.operationName;
console.log(name);
```

### Variables
The `CreateInvitation` mutation requires an argument of type `CreateInvitationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateInvitationVariables {
  organizationId: UUIDString;
  email: string;
  role: OrgRole;
  projectIds?: UUIDString[] | null;
  tokenHash: string;
  invitedById: UUIDString;
  expiresAt: TimestampString;
}
```
### Return Type
Recall that executing the `CreateInvitation` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateInvitationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateInvitationData {
  invitation_insert: Invitation_Key;
}
```
### Using `CreateInvitation`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createInvitation, CreateInvitationVariables } from '@strata/dataconnect-web';

// The `CreateInvitation` mutation requires an argument of type `CreateInvitationVariables`:
const createInvitationVars: CreateInvitationVariables = {
  organizationId: ..., 
  email: ..., 
  role: ..., 
  projectIds: ..., // optional
  tokenHash: ..., 
  invitedById: ..., 
  expiresAt: ..., 
};

// Call the `createInvitation()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createInvitation(createInvitationVars);
// Variables can be defined inline as well.
const { data } = await createInvitation({ organizationId: ..., email: ..., role: ..., projectIds: ..., tokenHash: ..., invitedById: ..., expiresAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createInvitation(dataConnect, createInvitationVars);

console.log(data.invitation_insert);

// Or, you can use the `Promise` API.
createInvitation(createInvitationVars).then((response) => {
  const data = response.data;
  console.log(data.invitation_insert);
});
```

### Using `CreateInvitation`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createInvitationRef, CreateInvitationVariables } from '@strata/dataconnect-web';

// The `CreateInvitation` mutation requires an argument of type `CreateInvitationVariables`:
const createInvitationVars: CreateInvitationVariables = {
  organizationId: ..., 
  email: ..., 
  role: ..., 
  projectIds: ..., // optional
  tokenHash: ..., 
  invitedById: ..., 
  expiresAt: ..., 
};

// Call the `createInvitationRef()` function to get a reference to the mutation.
const ref = createInvitationRef(createInvitationVars);
// Variables can be defined inline as well.
const ref = createInvitationRef({ organizationId: ..., email: ..., role: ..., projectIds: ..., tokenHash: ..., invitedById: ..., expiresAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createInvitationRef(dataConnect, createInvitationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.invitation_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.invitation_insert);
});
```

## UpdateInvitation
You can execute the `UpdateInvitation` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateInvitation(vars: UpdateInvitationVariables): MutationPromise<UpdateInvitationData, UpdateInvitationVariables>;

interface UpdateInvitationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateInvitationVariables): MutationRef<UpdateInvitationData, UpdateInvitationVariables>;
}
export const updateInvitationRef: UpdateInvitationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateInvitation(dc: DataConnect, vars: UpdateInvitationVariables): MutationPromise<UpdateInvitationData, UpdateInvitationVariables>;

interface UpdateInvitationRef {
  ...
  (dc: DataConnect, vars: UpdateInvitationVariables): MutationRef<UpdateInvitationData, UpdateInvitationVariables>;
}
export const updateInvitationRef: UpdateInvitationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateInvitationRef:
```typescript
const name = updateInvitationRef.operationName;
console.log(name);
```

### Variables
The `UpdateInvitation` mutation requires an argument of type `UpdateInvitationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateInvitationVariables {
  id: UUIDString;
  tokenHash?: string | null;
  expiresAt?: TimestampString | null;
  status?: InvitationStatus | null;
  acceptedAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `UpdateInvitation` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateInvitationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateInvitationData {
  invitation_update?: Invitation_Key | null;
}
```
### Using `UpdateInvitation`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateInvitation, UpdateInvitationVariables } from '@strata/dataconnect-web';

// The `UpdateInvitation` mutation requires an argument of type `UpdateInvitationVariables`:
const updateInvitationVars: UpdateInvitationVariables = {
  id: ..., 
  tokenHash: ..., // optional
  expiresAt: ..., // optional
  status: ..., // optional
  acceptedAt: ..., // optional
};

// Call the `updateInvitation()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateInvitation(updateInvitationVars);
// Variables can be defined inline as well.
const { data } = await updateInvitation({ id: ..., tokenHash: ..., expiresAt: ..., status: ..., acceptedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateInvitation(dataConnect, updateInvitationVars);

console.log(data.invitation_update);

// Or, you can use the `Promise` API.
updateInvitation(updateInvitationVars).then((response) => {
  const data = response.data;
  console.log(data.invitation_update);
});
```

### Using `UpdateInvitation`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateInvitationRef, UpdateInvitationVariables } from '@strata/dataconnect-web';

// The `UpdateInvitation` mutation requires an argument of type `UpdateInvitationVariables`:
const updateInvitationVars: UpdateInvitationVariables = {
  id: ..., 
  tokenHash: ..., // optional
  expiresAt: ..., // optional
  status: ..., // optional
  acceptedAt: ..., // optional
};

// Call the `updateInvitationRef()` function to get a reference to the mutation.
const ref = updateInvitationRef(updateInvitationVars);
// Variables can be defined inline as well.
const ref = updateInvitationRef({ id: ..., tokenHash: ..., expiresAt: ..., status: ..., acceptedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateInvitationRef(dataConnect, updateInvitationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.invitation_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.invitation_update);
});
```

## CreateTeam
You can execute the `CreateTeam` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createTeam(vars: CreateTeamVariables): MutationPromise<CreateTeamData, CreateTeamVariables>;

interface CreateTeamRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTeamVariables): MutationRef<CreateTeamData, CreateTeamVariables>;
}
export const createTeamRef: CreateTeamRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTeam(dc: DataConnect, vars: CreateTeamVariables): MutationPromise<CreateTeamData, CreateTeamVariables>;

interface CreateTeamRef {
  ...
  (dc: DataConnect, vars: CreateTeamVariables): MutationRef<CreateTeamData, CreateTeamVariables>;
}
export const createTeamRef: CreateTeamRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTeamRef:
```typescript
const name = createTeamRef.operationName;
console.log(name);
```

### Variables
The `CreateTeam` mutation requires an argument of type `CreateTeamVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTeamVariables {
  id: UUIDString;
  organizationId: UUIDString;
  name: string;
  description?: string | null;
  color: string;
  leaderId?: UUIDString | null;
}
```
### Return Type
Recall that executing the `CreateTeam` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTeamData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTeamData {
  team_insert: Team_Key;
}
```
### Using `CreateTeam`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTeam, CreateTeamVariables } from '@strata/dataconnect-web';

// The `CreateTeam` mutation requires an argument of type `CreateTeamVariables`:
const createTeamVars: CreateTeamVariables = {
  id: ..., 
  organizationId: ..., 
  name: ..., 
  description: ..., // optional
  color: ..., 
  leaderId: ..., // optional
};

// Call the `createTeam()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTeam(createTeamVars);
// Variables can be defined inline as well.
const { data } = await createTeam({ id: ..., organizationId: ..., name: ..., description: ..., color: ..., leaderId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTeam(dataConnect, createTeamVars);

console.log(data.team_insert);

// Or, you can use the `Promise` API.
createTeam(createTeamVars).then((response) => {
  const data = response.data;
  console.log(data.team_insert);
});
```

### Using `CreateTeam`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTeamRef, CreateTeamVariables } from '@strata/dataconnect-web';

// The `CreateTeam` mutation requires an argument of type `CreateTeamVariables`:
const createTeamVars: CreateTeamVariables = {
  id: ..., 
  organizationId: ..., 
  name: ..., 
  description: ..., // optional
  color: ..., 
  leaderId: ..., // optional
};

// Call the `createTeamRef()` function to get a reference to the mutation.
const ref = createTeamRef(createTeamVars);
// Variables can be defined inline as well.
const ref = createTeamRef({ id: ..., organizationId: ..., name: ..., description: ..., color: ..., leaderId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTeamRef(dataConnect, createTeamVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.team_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.team_insert);
});
```

## UpdateTeam
You can execute the `UpdateTeam` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTeam(vars: UpdateTeamVariables): MutationPromise<UpdateTeamData, UpdateTeamVariables>;

interface UpdateTeamRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTeamVariables): MutationRef<UpdateTeamData, UpdateTeamVariables>;
}
export const updateTeamRef: UpdateTeamRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTeam(dc: DataConnect, vars: UpdateTeamVariables): MutationPromise<UpdateTeamData, UpdateTeamVariables>;

interface UpdateTeamRef {
  ...
  (dc: DataConnect, vars: UpdateTeamVariables): MutationRef<UpdateTeamData, UpdateTeamVariables>;
}
export const updateTeamRef: UpdateTeamRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTeamRef:
```typescript
const name = updateTeamRef.operationName;
console.log(name);
```

### Variables
The `UpdateTeam` mutation requires an argument of type `UpdateTeamVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTeamVariables {
  id: UUIDString;
  name?: string | null;
  description?: string | null;
  color?: string | null;
  leaderId?: UUIDString | null;
  deletedAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `UpdateTeam` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTeamData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTeamData {
  team_update?: Team_Key | null;
}
```
### Using `UpdateTeam`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTeam, UpdateTeamVariables } from '@strata/dataconnect-web';

// The `UpdateTeam` mutation requires an argument of type `UpdateTeamVariables`:
const updateTeamVars: UpdateTeamVariables = {
  id: ..., 
  name: ..., // optional
  description: ..., // optional
  color: ..., // optional
  leaderId: ..., // optional
  deletedAt: ..., // optional
};

// Call the `updateTeam()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTeam(updateTeamVars);
// Variables can be defined inline as well.
const { data } = await updateTeam({ id: ..., name: ..., description: ..., color: ..., leaderId: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTeam(dataConnect, updateTeamVars);

console.log(data.team_update);

// Or, you can use the `Promise` API.
updateTeam(updateTeamVars).then((response) => {
  const data = response.data;
  console.log(data.team_update);
});
```

### Using `UpdateTeam`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTeamRef, UpdateTeamVariables } from '@strata/dataconnect-web';

// The `UpdateTeam` mutation requires an argument of type `UpdateTeamVariables`:
const updateTeamVars: UpdateTeamVariables = {
  id: ..., 
  name: ..., // optional
  description: ..., // optional
  color: ..., // optional
  leaderId: ..., // optional
  deletedAt: ..., // optional
};

// Call the `updateTeamRef()` function to get a reference to the mutation.
const ref = updateTeamRef(updateTeamVars);
// Variables can be defined inline as well.
const ref = updateTeamRef({ id: ..., name: ..., description: ..., color: ..., leaderId: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTeamRef(dataConnect, updateTeamVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.team_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.team_update);
});
```

## CreateTeamMember
You can execute the `CreateTeamMember` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createTeamMember(vars: CreateTeamMemberVariables): MutationPromise<CreateTeamMemberData, CreateTeamMemberVariables>;

interface CreateTeamMemberRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTeamMemberVariables): MutationRef<CreateTeamMemberData, CreateTeamMemberVariables>;
}
export const createTeamMemberRef: CreateTeamMemberRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTeamMember(dc: DataConnect, vars: CreateTeamMemberVariables): MutationPromise<CreateTeamMemberData, CreateTeamMemberVariables>;

interface CreateTeamMemberRef {
  ...
  (dc: DataConnect, vars: CreateTeamMemberVariables): MutationRef<CreateTeamMemberData, CreateTeamMemberVariables>;
}
export const createTeamMemberRef: CreateTeamMemberRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTeamMemberRef:
```typescript
const name = createTeamMemberRef.operationName;
console.log(name);
```

### Variables
The `CreateTeamMember` mutation requires an argument of type `CreateTeamMemberVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTeamMemberVariables {
  organizationId: UUIDString;
  teamId: UUIDString;
  userId: UUIDString;
  role: TeamMemberRole;
}
```
### Return Type
Recall that executing the `CreateTeamMember` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTeamMemberData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTeamMemberData {
  teamMember_insert: TeamMember_Key;
}
```
### Using `CreateTeamMember`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTeamMember, CreateTeamMemberVariables } from '@strata/dataconnect-web';

// The `CreateTeamMember` mutation requires an argument of type `CreateTeamMemberVariables`:
const createTeamMemberVars: CreateTeamMemberVariables = {
  organizationId: ..., 
  teamId: ..., 
  userId: ..., 
  role: ..., 
};

// Call the `createTeamMember()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTeamMember(createTeamMemberVars);
// Variables can be defined inline as well.
const { data } = await createTeamMember({ organizationId: ..., teamId: ..., userId: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTeamMember(dataConnect, createTeamMemberVars);

console.log(data.teamMember_insert);

// Or, you can use the `Promise` API.
createTeamMember(createTeamMemberVars).then((response) => {
  const data = response.data;
  console.log(data.teamMember_insert);
});
```

### Using `CreateTeamMember`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTeamMemberRef, CreateTeamMemberVariables } from '@strata/dataconnect-web';

// The `CreateTeamMember` mutation requires an argument of type `CreateTeamMemberVariables`:
const createTeamMemberVars: CreateTeamMemberVariables = {
  organizationId: ..., 
  teamId: ..., 
  userId: ..., 
  role: ..., 
};

// Call the `createTeamMemberRef()` function to get a reference to the mutation.
const ref = createTeamMemberRef(createTeamMemberVars);
// Variables can be defined inline as well.
const ref = createTeamMemberRef({ organizationId: ..., teamId: ..., userId: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTeamMemberRef(dataConnect, createTeamMemberVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.teamMember_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.teamMember_insert);
});
```

## UpdateTeamMember
You can execute the `UpdateTeamMember` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTeamMember(vars: UpdateTeamMemberVariables): MutationPromise<UpdateTeamMemberData, UpdateTeamMemberVariables>;

interface UpdateTeamMemberRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTeamMemberVariables): MutationRef<UpdateTeamMemberData, UpdateTeamMemberVariables>;
}
export const updateTeamMemberRef: UpdateTeamMemberRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTeamMember(dc: DataConnect, vars: UpdateTeamMemberVariables): MutationPromise<UpdateTeamMemberData, UpdateTeamMemberVariables>;

interface UpdateTeamMemberRef {
  ...
  (dc: DataConnect, vars: UpdateTeamMemberVariables): MutationRef<UpdateTeamMemberData, UpdateTeamMemberVariables>;
}
export const updateTeamMemberRef: UpdateTeamMemberRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTeamMemberRef:
```typescript
const name = updateTeamMemberRef.operationName;
console.log(name);
```

### Variables
The `UpdateTeamMember` mutation requires an argument of type `UpdateTeamMemberVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTeamMemberVariables {
  id: UUIDString;
  role: TeamMemberRole;
}
```
### Return Type
Recall that executing the `UpdateTeamMember` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTeamMemberData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTeamMemberData {
  teamMember_update?: TeamMember_Key | null;
}
```
### Using `UpdateTeamMember`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTeamMember, UpdateTeamMemberVariables } from '@strata/dataconnect-web';

// The `UpdateTeamMember` mutation requires an argument of type `UpdateTeamMemberVariables`:
const updateTeamMemberVars: UpdateTeamMemberVariables = {
  id: ..., 
  role: ..., 
};

// Call the `updateTeamMember()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTeamMember(updateTeamMemberVars);
// Variables can be defined inline as well.
const { data } = await updateTeamMember({ id: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTeamMember(dataConnect, updateTeamMemberVars);

console.log(data.teamMember_update);

// Or, you can use the `Promise` API.
updateTeamMember(updateTeamMemberVars).then((response) => {
  const data = response.data;
  console.log(data.teamMember_update);
});
```

### Using `UpdateTeamMember`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTeamMemberRef, UpdateTeamMemberVariables } from '@strata/dataconnect-web';

// The `UpdateTeamMember` mutation requires an argument of type `UpdateTeamMemberVariables`:
const updateTeamMemberVars: UpdateTeamMemberVariables = {
  id: ..., 
  role: ..., 
};

// Call the `updateTeamMemberRef()` function to get a reference to the mutation.
const ref = updateTeamMemberRef(updateTeamMemberVars);
// Variables can be defined inline as well.
const ref = updateTeamMemberRef({ id: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTeamMemberRef(dataConnect, updateTeamMemberVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.teamMember_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.teamMember_update);
});
```

## DeleteTeamMemberByTeamAndUser
You can execute the `DeleteTeamMemberByTeamAndUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteTeamMemberByTeamAndUser(vars: DeleteTeamMemberByTeamAndUserVariables): MutationPromise<DeleteTeamMemberByTeamAndUserData, DeleteTeamMemberByTeamAndUserVariables>;

interface DeleteTeamMemberByTeamAndUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTeamMemberByTeamAndUserVariables): MutationRef<DeleteTeamMemberByTeamAndUserData, DeleteTeamMemberByTeamAndUserVariables>;
}
export const deleteTeamMemberByTeamAndUserRef: DeleteTeamMemberByTeamAndUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteTeamMemberByTeamAndUser(dc: DataConnect, vars: DeleteTeamMemberByTeamAndUserVariables): MutationPromise<DeleteTeamMemberByTeamAndUserData, DeleteTeamMemberByTeamAndUserVariables>;

interface DeleteTeamMemberByTeamAndUserRef {
  ...
  (dc: DataConnect, vars: DeleteTeamMemberByTeamAndUserVariables): MutationRef<DeleteTeamMemberByTeamAndUserData, DeleteTeamMemberByTeamAndUserVariables>;
}
export const deleteTeamMemberByTeamAndUserRef: DeleteTeamMemberByTeamAndUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteTeamMemberByTeamAndUserRef:
```typescript
const name = deleteTeamMemberByTeamAndUserRef.operationName;
console.log(name);
```

### Variables
The `DeleteTeamMemberByTeamAndUser` mutation requires an argument of type `DeleteTeamMemberByTeamAndUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteTeamMemberByTeamAndUserVariables {
  teamId: UUIDString;
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteTeamMemberByTeamAndUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteTeamMemberByTeamAndUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteTeamMemberByTeamAndUserData {
  teamMember_deleteMany: number;
}
```
### Using `DeleteTeamMemberByTeamAndUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteTeamMemberByTeamAndUser, DeleteTeamMemberByTeamAndUserVariables } from '@strata/dataconnect-web';

// The `DeleteTeamMemberByTeamAndUser` mutation requires an argument of type `DeleteTeamMemberByTeamAndUserVariables`:
const deleteTeamMemberByTeamAndUserVars: DeleteTeamMemberByTeamAndUserVariables = {
  teamId: ..., 
  userId: ..., 
};

// Call the `deleteTeamMemberByTeamAndUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteTeamMemberByTeamAndUser(deleteTeamMemberByTeamAndUserVars);
// Variables can be defined inline as well.
const { data } = await deleteTeamMemberByTeamAndUser({ teamId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteTeamMemberByTeamAndUser(dataConnect, deleteTeamMemberByTeamAndUserVars);

console.log(data.teamMember_deleteMany);

// Or, you can use the `Promise` API.
deleteTeamMemberByTeamAndUser(deleteTeamMemberByTeamAndUserVars).then((response) => {
  const data = response.data;
  console.log(data.teamMember_deleteMany);
});
```

### Using `DeleteTeamMemberByTeamAndUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteTeamMemberByTeamAndUserRef, DeleteTeamMemberByTeamAndUserVariables } from '@strata/dataconnect-web';

// The `DeleteTeamMemberByTeamAndUser` mutation requires an argument of type `DeleteTeamMemberByTeamAndUserVariables`:
const deleteTeamMemberByTeamAndUserVars: DeleteTeamMemberByTeamAndUserVariables = {
  teamId: ..., 
  userId: ..., 
};

// Call the `deleteTeamMemberByTeamAndUserRef()` function to get a reference to the mutation.
const ref = deleteTeamMemberByTeamAndUserRef(deleteTeamMemberByTeamAndUserVars);
// Variables can be defined inline as well.
const ref = deleteTeamMemberByTeamAndUserRef({ teamId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteTeamMemberByTeamAndUserRef(dataConnect, deleteTeamMemberByTeamAndUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.teamMember_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.teamMember_deleteMany);
});
```

## DeleteTeamMembersByTeam
You can execute the `DeleteTeamMembersByTeam` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteTeamMembersByTeam(vars: DeleteTeamMembersByTeamVariables): MutationPromise<DeleteTeamMembersByTeamData, DeleteTeamMembersByTeamVariables>;

interface DeleteTeamMembersByTeamRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTeamMembersByTeamVariables): MutationRef<DeleteTeamMembersByTeamData, DeleteTeamMembersByTeamVariables>;
}
export const deleteTeamMembersByTeamRef: DeleteTeamMembersByTeamRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteTeamMembersByTeam(dc: DataConnect, vars: DeleteTeamMembersByTeamVariables): MutationPromise<DeleteTeamMembersByTeamData, DeleteTeamMembersByTeamVariables>;

interface DeleteTeamMembersByTeamRef {
  ...
  (dc: DataConnect, vars: DeleteTeamMembersByTeamVariables): MutationRef<DeleteTeamMembersByTeamData, DeleteTeamMembersByTeamVariables>;
}
export const deleteTeamMembersByTeamRef: DeleteTeamMembersByTeamRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteTeamMembersByTeamRef:
```typescript
const name = deleteTeamMembersByTeamRef.operationName;
console.log(name);
```

### Variables
The `DeleteTeamMembersByTeam` mutation requires an argument of type `DeleteTeamMembersByTeamVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteTeamMembersByTeamVariables {
  teamId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteTeamMembersByTeam` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteTeamMembersByTeamData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteTeamMembersByTeamData {
  teamMember_deleteMany: number;
}
```
### Using `DeleteTeamMembersByTeam`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteTeamMembersByTeam, DeleteTeamMembersByTeamVariables } from '@strata/dataconnect-web';

// The `DeleteTeamMembersByTeam` mutation requires an argument of type `DeleteTeamMembersByTeamVariables`:
const deleteTeamMembersByTeamVars: DeleteTeamMembersByTeamVariables = {
  teamId: ..., 
};

// Call the `deleteTeamMembersByTeam()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteTeamMembersByTeam(deleteTeamMembersByTeamVars);
// Variables can be defined inline as well.
const { data } = await deleteTeamMembersByTeam({ teamId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteTeamMembersByTeam(dataConnect, deleteTeamMembersByTeamVars);

console.log(data.teamMember_deleteMany);

// Or, you can use the `Promise` API.
deleteTeamMembersByTeam(deleteTeamMembersByTeamVars).then((response) => {
  const data = response.data;
  console.log(data.teamMember_deleteMany);
});
```

### Using `DeleteTeamMembersByTeam`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteTeamMembersByTeamRef, DeleteTeamMembersByTeamVariables } from '@strata/dataconnect-web';

// The `DeleteTeamMembersByTeam` mutation requires an argument of type `DeleteTeamMembersByTeamVariables`:
const deleteTeamMembersByTeamVars: DeleteTeamMembersByTeamVariables = {
  teamId: ..., 
};

// Call the `deleteTeamMembersByTeamRef()` function to get a reference to the mutation.
const ref = deleteTeamMembersByTeamRef(deleteTeamMembersByTeamVars);
// Variables can be defined inline as well.
const ref = deleteTeamMembersByTeamRef({ teamId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteTeamMembersByTeamRef(dataConnect, deleteTeamMembersByTeamVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.teamMember_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.teamMember_deleteMany);
});
```

## DeleteTeamMembersByOrgAndUser
You can execute the `DeleteTeamMembersByOrgAndUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteTeamMembersByOrgAndUser(vars: DeleteTeamMembersByOrgAndUserVariables): MutationPromise<DeleteTeamMembersByOrgAndUserData, DeleteTeamMembersByOrgAndUserVariables>;

interface DeleteTeamMembersByOrgAndUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTeamMembersByOrgAndUserVariables): MutationRef<DeleteTeamMembersByOrgAndUserData, DeleteTeamMembersByOrgAndUserVariables>;
}
export const deleteTeamMembersByOrgAndUserRef: DeleteTeamMembersByOrgAndUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteTeamMembersByOrgAndUser(dc: DataConnect, vars: DeleteTeamMembersByOrgAndUserVariables): MutationPromise<DeleteTeamMembersByOrgAndUserData, DeleteTeamMembersByOrgAndUserVariables>;

interface DeleteTeamMembersByOrgAndUserRef {
  ...
  (dc: DataConnect, vars: DeleteTeamMembersByOrgAndUserVariables): MutationRef<DeleteTeamMembersByOrgAndUserData, DeleteTeamMembersByOrgAndUserVariables>;
}
export const deleteTeamMembersByOrgAndUserRef: DeleteTeamMembersByOrgAndUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteTeamMembersByOrgAndUserRef:
```typescript
const name = deleteTeamMembersByOrgAndUserRef.operationName;
console.log(name);
```

### Variables
The `DeleteTeamMembersByOrgAndUser` mutation requires an argument of type `DeleteTeamMembersByOrgAndUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteTeamMembersByOrgAndUserVariables {
  organizationId: UUIDString;
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteTeamMembersByOrgAndUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteTeamMembersByOrgAndUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteTeamMembersByOrgAndUserData {
  teamMember_deleteMany: number;
}
```
### Using `DeleteTeamMembersByOrgAndUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteTeamMembersByOrgAndUser, DeleteTeamMembersByOrgAndUserVariables } from '@strata/dataconnect-web';

// The `DeleteTeamMembersByOrgAndUser` mutation requires an argument of type `DeleteTeamMembersByOrgAndUserVariables`:
const deleteTeamMembersByOrgAndUserVars: DeleteTeamMembersByOrgAndUserVariables = {
  organizationId: ..., 
  userId: ..., 
};

// Call the `deleteTeamMembersByOrgAndUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteTeamMembersByOrgAndUser(deleteTeamMembersByOrgAndUserVars);
// Variables can be defined inline as well.
const { data } = await deleteTeamMembersByOrgAndUser({ organizationId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteTeamMembersByOrgAndUser(dataConnect, deleteTeamMembersByOrgAndUserVars);

console.log(data.teamMember_deleteMany);

// Or, you can use the `Promise` API.
deleteTeamMembersByOrgAndUser(deleteTeamMembersByOrgAndUserVars).then((response) => {
  const data = response.data;
  console.log(data.teamMember_deleteMany);
});
```

### Using `DeleteTeamMembersByOrgAndUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteTeamMembersByOrgAndUserRef, DeleteTeamMembersByOrgAndUserVariables } from '@strata/dataconnect-web';

// The `DeleteTeamMembersByOrgAndUser` mutation requires an argument of type `DeleteTeamMembersByOrgAndUserVariables`:
const deleteTeamMembersByOrgAndUserVars: DeleteTeamMembersByOrgAndUserVariables = {
  organizationId: ..., 
  userId: ..., 
};

// Call the `deleteTeamMembersByOrgAndUserRef()` function to get a reference to the mutation.
const ref = deleteTeamMembersByOrgAndUserRef(deleteTeamMembersByOrgAndUserVars);
// Variables can be defined inline as well.
const ref = deleteTeamMembersByOrgAndUserRef({ organizationId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteTeamMembersByOrgAndUserRef(dataConnect, deleteTeamMembersByOrgAndUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.teamMember_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.teamMember_deleteMany);
});
```

## CreateProject
You can execute the `CreateProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createProject(vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
}
export const createProjectRef: CreateProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createProject(dc: DataConnect, vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateProjectRef {
  ...
  (dc: DataConnect, vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
}
export const createProjectRef: CreateProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createProjectRef:
```typescript
const name = createProjectRef.operationName;
console.log(name);
```

### Variables
The `CreateProject` mutation requires an argument of type `CreateProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateProjectVariables {
  id: UUIDString;
  organizationId: UUIDString;
  name: string;
  key: string;
  description?: string | null;
  status: ProjectStatus;
  priority: Priority;
  startDate?: TimestampString | null;
  deadline?: TimestampString | null;
  managerId?: UUIDString | null;
  teamId?: UUIDString | null;
  color: string;
  isPrivate: boolean;
}
```
### Return Type
Recall that executing the `CreateProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateProjectData {
  project_insert: Project_Key;
}
```
### Using `CreateProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createProject, CreateProjectVariables } from '@strata/dataconnect-web';

// The `CreateProject` mutation requires an argument of type `CreateProjectVariables`:
const createProjectVars: CreateProjectVariables = {
  id: ..., 
  organizationId: ..., 
  name: ..., 
  key: ..., 
  description: ..., // optional
  status: ..., 
  priority: ..., 
  startDate: ..., // optional
  deadline: ..., // optional
  managerId: ..., // optional
  teamId: ..., // optional
  color: ..., 
  isPrivate: ..., 
};

// Call the `createProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createProject(createProjectVars);
// Variables can be defined inline as well.
const { data } = await createProject({ id: ..., organizationId: ..., name: ..., key: ..., description: ..., status: ..., priority: ..., startDate: ..., deadline: ..., managerId: ..., teamId: ..., color: ..., isPrivate: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createProject(dataConnect, createProjectVars);

console.log(data.project_insert);

// Or, you can use the `Promise` API.
createProject(createProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_insert);
});
```

### Using `CreateProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createProjectRef, CreateProjectVariables } from '@strata/dataconnect-web';

// The `CreateProject` mutation requires an argument of type `CreateProjectVariables`:
const createProjectVars: CreateProjectVariables = {
  id: ..., 
  organizationId: ..., 
  name: ..., 
  key: ..., 
  description: ..., // optional
  status: ..., 
  priority: ..., 
  startDate: ..., // optional
  deadline: ..., // optional
  managerId: ..., // optional
  teamId: ..., // optional
  color: ..., 
  isPrivate: ..., 
};

// Call the `createProjectRef()` function to get a reference to the mutation.
const ref = createProjectRef(createProjectVars);
// Variables can be defined inline as well.
const ref = createProjectRef({ id: ..., organizationId: ..., name: ..., key: ..., description: ..., status: ..., priority: ..., startDate: ..., deadline: ..., managerId: ..., teamId: ..., color: ..., isPrivate: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createProjectRef(dataConnect, createProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_insert);
});
```

## UpdateProject
You can execute the `UpdateProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateProject(vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;

interface UpdateProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
}
export const updateProjectRef: UpdateProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateProject(dc: DataConnect, vars: UpdateProjectVariables): MutationPromise<UpdateProjectData, UpdateProjectVariables>;

interface UpdateProjectRef {
  ...
  (dc: DataConnect, vars: UpdateProjectVariables): MutationRef<UpdateProjectData, UpdateProjectVariables>;
}
export const updateProjectRef: UpdateProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateProjectRef:
```typescript
const name = updateProjectRef.operationName;
console.log(name);
```

### Variables
The `UpdateProject` mutation requires an argument of type `UpdateProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateProjectVariables {
  id: UUIDString;
  name?: string | null;
  description?: string | null;
  status?: ProjectStatus | null;
  priority?: Priority | null;
  startDate?: TimestampString | null;
  deadline?: TimestampString | null;
  managerId?: UUIDString | null;
  teamId?: UUIDString | null;
  color?: string | null;
  isPrivate?: boolean | null;
  deletedAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `UpdateProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateProjectData {
  project_update?: Project_Key | null;
}
```
### Using `UpdateProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateProject, UpdateProjectVariables } from '@strata/dataconnect-web';

// The `UpdateProject` mutation requires an argument of type `UpdateProjectVariables`:
const updateProjectVars: UpdateProjectVariables = {
  id: ..., 
  name: ..., // optional
  description: ..., // optional
  status: ..., // optional
  priority: ..., // optional
  startDate: ..., // optional
  deadline: ..., // optional
  managerId: ..., // optional
  teamId: ..., // optional
  color: ..., // optional
  isPrivate: ..., // optional
  deletedAt: ..., // optional
};

// Call the `updateProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateProject(updateProjectVars);
// Variables can be defined inline as well.
const { data } = await updateProject({ id: ..., name: ..., description: ..., status: ..., priority: ..., startDate: ..., deadline: ..., managerId: ..., teamId: ..., color: ..., isPrivate: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateProject(dataConnect, updateProjectVars);

console.log(data.project_update);

// Or, you can use the `Promise` API.
updateProject(updateProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_update);
});
```

### Using `UpdateProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateProjectRef, UpdateProjectVariables } from '@strata/dataconnect-web';

// The `UpdateProject` mutation requires an argument of type `UpdateProjectVariables`:
const updateProjectVars: UpdateProjectVariables = {
  id: ..., 
  name: ..., // optional
  description: ..., // optional
  status: ..., // optional
  priority: ..., // optional
  startDate: ..., // optional
  deadline: ..., // optional
  managerId: ..., // optional
  teamId: ..., // optional
  color: ..., // optional
  isPrivate: ..., // optional
  deletedAt: ..., // optional
};

// Call the `updateProjectRef()` function to get a reference to the mutation.
const ref = updateProjectRef(updateProjectVars);
// Variables can be defined inline as well.
const ref = updateProjectRef({ id: ..., name: ..., description: ..., status: ..., priority: ..., startDate: ..., deadline: ..., managerId: ..., teamId: ..., color: ..., isPrivate: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateProjectRef(dataConnect, updateProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_update);
});
```

## ClearTeamFromProjects
You can execute the `ClearTeamFromProjects` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
clearTeamFromProjects(vars: ClearTeamFromProjectsVariables): MutationPromise<ClearTeamFromProjectsData, ClearTeamFromProjectsVariables>;

interface ClearTeamFromProjectsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ClearTeamFromProjectsVariables): MutationRef<ClearTeamFromProjectsData, ClearTeamFromProjectsVariables>;
}
export const clearTeamFromProjectsRef: ClearTeamFromProjectsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
clearTeamFromProjects(dc: DataConnect, vars: ClearTeamFromProjectsVariables): MutationPromise<ClearTeamFromProjectsData, ClearTeamFromProjectsVariables>;

interface ClearTeamFromProjectsRef {
  ...
  (dc: DataConnect, vars: ClearTeamFromProjectsVariables): MutationRef<ClearTeamFromProjectsData, ClearTeamFromProjectsVariables>;
}
export const clearTeamFromProjectsRef: ClearTeamFromProjectsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the clearTeamFromProjectsRef:
```typescript
const name = clearTeamFromProjectsRef.operationName;
console.log(name);
```

### Variables
The `ClearTeamFromProjects` mutation requires an argument of type `ClearTeamFromProjectsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ClearTeamFromProjectsVariables {
  organizationId: UUIDString;
  teamId: UUIDString;
}
```
### Return Type
Recall that executing the `ClearTeamFromProjects` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ClearTeamFromProjectsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ClearTeamFromProjectsData {
  project_updateMany: number;
}
```
### Using `ClearTeamFromProjects`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, clearTeamFromProjects, ClearTeamFromProjectsVariables } from '@strata/dataconnect-web';

// The `ClearTeamFromProjects` mutation requires an argument of type `ClearTeamFromProjectsVariables`:
const clearTeamFromProjectsVars: ClearTeamFromProjectsVariables = {
  organizationId: ..., 
  teamId: ..., 
};

// Call the `clearTeamFromProjects()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await clearTeamFromProjects(clearTeamFromProjectsVars);
// Variables can be defined inline as well.
const { data } = await clearTeamFromProjects({ organizationId: ..., teamId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await clearTeamFromProjects(dataConnect, clearTeamFromProjectsVars);

console.log(data.project_updateMany);

// Or, you can use the `Promise` API.
clearTeamFromProjects(clearTeamFromProjectsVars).then((response) => {
  const data = response.data;
  console.log(data.project_updateMany);
});
```

### Using `ClearTeamFromProjects`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, clearTeamFromProjectsRef, ClearTeamFromProjectsVariables } from '@strata/dataconnect-web';

// The `ClearTeamFromProjects` mutation requires an argument of type `ClearTeamFromProjectsVariables`:
const clearTeamFromProjectsVars: ClearTeamFromProjectsVariables = {
  organizationId: ..., 
  teamId: ..., 
};

// Call the `clearTeamFromProjectsRef()` function to get a reference to the mutation.
const ref = clearTeamFromProjectsRef(clearTeamFromProjectsVars);
// Variables can be defined inline as well.
const ref = clearTeamFromProjectsRef({ organizationId: ..., teamId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = clearTeamFromProjectsRef(dataConnect, clearTeamFromProjectsVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_updateMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_updateMany);
});
```

## IncrementProjectTaskCounter
You can execute the `IncrementProjectTaskCounter` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
incrementProjectTaskCounter(vars: IncrementProjectTaskCounterVariables): MutationPromise<IncrementProjectTaskCounterData, IncrementProjectTaskCounterVariables>;

interface IncrementProjectTaskCounterRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: IncrementProjectTaskCounterVariables): MutationRef<IncrementProjectTaskCounterData, IncrementProjectTaskCounterVariables>;
}
export const incrementProjectTaskCounterRef: IncrementProjectTaskCounterRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
incrementProjectTaskCounter(dc: DataConnect, vars: IncrementProjectTaskCounterVariables): MutationPromise<IncrementProjectTaskCounterData, IncrementProjectTaskCounterVariables>;

interface IncrementProjectTaskCounterRef {
  ...
  (dc: DataConnect, vars: IncrementProjectTaskCounterVariables): MutationRef<IncrementProjectTaskCounterData, IncrementProjectTaskCounterVariables>;
}
export const incrementProjectTaskCounterRef: IncrementProjectTaskCounterRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the incrementProjectTaskCounterRef:
```typescript
const name = incrementProjectTaskCounterRef.operationName;
console.log(name);
```

### Variables
The `IncrementProjectTaskCounter` mutation requires an argument of type `IncrementProjectTaskCounterVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface IncrementProjectTaskCounterVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `IncrementProjectTaskCounter` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `IncrementProjectTaskCounterData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface IncrementProjectTaskCounterData {
  project_update?: Project_Key | null;
}
```
### Using `IncrementProjectTaskCounter`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, incrementProjectTaskCounter, IncrementProjectTaskCounterVariables } from '@strata/dataconnect-web';

// The `IncrementProjectTaskCounter` mutation requires an argument of type `IncrementProjectTaskCounterVariables`:
const incrementProjectTaskCounterVars: IncrementProjectTaskCounterVariables = {
  id: ..., 
};

// Call the `incrementProjectTaskCounter()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await incrementProjectTaskCounter(incrementProjectTaskCounterVars);
// Variables can be defined inline as well.
const { data } = await incrementProjectTaskCounter({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await incrementProjectTaskCounter(dataConnect, incrementProjectTaskCounterVars);

console.log(data.project_update);

// Or, you can use the `Promise` API.
incrementProjectTaskCounter(incrementProjectTaskCounterVars).then((response) => {
  const data = response.data;
  console.log(data.project_update);
});
```

### Using `IncrementProjectTaskCounter`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, incrementProjectTaskCounterRef, IncrementProjectTaskCounterVariables } from '@strata/dataconnect-web';

// The `IncrementProjectTaskCounter` mutation requires an argument of type `IncrementProjectTaskCounterVariables`:
const incrementProjectTaskCounterVars: IncrementProjectTaskCounterVariables = {
  id: ..., 
};

// Call the `incrementProjectTaskCounterRef()` function to get a reference to the mutation.
const ref = incrementProjectTaskCounterRef(incrementProjectTaskCounterVars);
// Variables can be defined inline as well.
const ref = incrementProjectTaskCounterRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = incrementProjectTaskCounterRef(dataConnect, incrementProjectTaskCounterVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_update);
});
```

## CreateProjectMember
You can execute the `CreateProjectMember` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createProjectMember(vars: CreateProjectMemberVariables): MutationPromise<CreateProjectMemberData, CreateProjectMemberVariables>;

interface CreateProjectMemberRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectMemberVariables): MutationRef<CreateProjectMemberData, CreateProjectMemberVariables>;
}
export const createProjectMemberRef: CreateProjectMemberRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createProjectMember(dc: DataConnect, vars: CreateProjectMemberVariables): MutationPromise<CreateProjectMemberData, CreateProjectMemberVariables>;

interface CreateProjectMemberRef {
  ...
  (dc: DataConnect, vars: CreateProjectMemberVariables): MutationRef<CreateProjectMemberData, CreateProjectMemberVariables>;
}
export const createProjectMemberRef: CreateProjectMemberRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createProjectMemberRef:
```typescript
const name = createProjectMemberRef.operationName;
console.log(name);
```

### Variables
The `CreateProjectMember` mutation requires an argument of type `CreateProjectMemberVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateProjectMemberVariables {
  organizationId: UUIDString;
  projectId: UUIDString;
  userId: UUIDString;
  role: ProjectMemberRole;
  addedById?: UUIDString | null;
}
```
### Return Type
Recall that executing the `CreateProjectMember` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateProjectMemberData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateProjectMemberData {
  projectMember_insert: ProjectMember_Key;
}
```
### Using `CreateProjectMember`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createProjectMember, CreateProjectMemberVariables } from '@strata/dataconnect-web';

// The `CreateProjectMember` mutation requires an argument of type `CreateProjectMemberVariables`:
const createProjectMemberVars: CreateProjectMemberVariables = {
  organizationId: ..., 
  projectId: ..., 
  userId: ..., 
  role: ..., 
  addedById: ..., // optional
};

// Call the `createProjectMember()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createProjectMember(createProjectMemberVars);
// Variables can be defined inline as well.
const { data } = await createProjectMember({ organizationId: ..., projectId: ..., userId: ..., role: ..., addedById: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createProjectMember(dataConnect, createProjectMemberVars);

console.log(data.projectMember_insert);

// Or, you can use the `Promise` API.
createProjectMember(createProjectMemberVars).then((response) => {
  const data = response.data;
  console.log(data.projectMember_insert);
});
```

### Using `CreateProjectMember`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createProjectMemberRef, CreateProjectMemberVariables } from '@strata/dataconnect-web';

// The `CreateProjectMember` mutation requires an argument of type `CreateProjectMemberVariables`:
const createProjectMemberVars: CreateProjectMemberVariables = {
  organizationId: ..., 
  projectId: ..., 
  userId: ..., 
  role: ..., 
  addedById: ..., // optional
};

// Call the `createProjectMemberRef()` function to get a reference to the mutation.
const ref = createProjectMemberRef(createProjectMemberVars);
// Variables can be defined inline as well.
const ref = createProjectMemberRef({ organizationId: ..., projectId: ..., userId: ..., role: ..., addedById: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createProjectMemberRef(dataConnect, createProjectMemberVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.projectMember_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.projectMember_insert);
});
```

## UpdateProjectMember
You can execute the `UpdateProjectMember` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateProjectMember(vars: UpdateProjectMemberVariables): MutationPromise<UpdateProjectMemberData, UpdateProjectMemberVariables>;

interface UpdateProjectMemberRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateProjectMemberVariables): MutationRef<UpdateProjectMemberData, UpdateProjectMemberVariables>;
}
export const updateProjectMemberRef: UpdateProjectMemberRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateProjectMember(dc: DataConnect, vars: UpdateProjectMemberVariables): MutationPromise<UpdateProjectMemberData, UpdateProjectMemberVariables>;

interface UpdateProjectMemberRef {
  ...
  (dc: DataConnect, vars: UpdateProjectMemberVariables): MutationRef<UpdateProjectMemberData, UpdateProjectMemberVariables>;
}
export const updateProjectMemberRef: UpdateProjectMemberRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateProjectMemberRef:
```typescript
const name = updateProjectMemberRef.operationName;
console.log(name);
```

### Variables
The `UpdateProjectMember` mutation requires an argument of type `UpdateProjectMemberVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateProjectMemberVariables {
  id: UUIDString;
  role: ProjectMemberRole;
}
```
### Return Type
Recall that executing the `UpdateProjectMember` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateProjectMemberData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateProjectMemberData {
  projectMember_update?: ProjectMember_Key | null;
}
```
### Using `UpdateProjectMember`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateProjectMember, UpdateProjectMemberVariables } from '@strata/dataconnect-web';

// The `UpdateProjectMember` mutation requires an argument of type `UpdateProjectMemberVariables`:
const updateProjectMemberVars: UpdateProjectMemberVariables = {
  id: ..., 
  role: ..., 
};

// Call the `updateProjectMember()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateProjectMember(updateProjectMemberVars);
// Variables can be defined inline as well.
const { data } = await updateProjectMember({ id: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateProjectMember(dataConnect, updateProjectMemberVars);

console.log(data.projectMember_update);

// Or, you can use the `Promise` API.
updateProjectMember(updateProjectMemberVars).then((response) => {
  const data = response.data;
  console.log(data.projectMember_update);
});
```

### Using `UpdateProjectMember`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateProjectMemberRef, UpdateProjectMemberVariables } from '@strata/dataconnect-web';

// The `UpdateProjectMember` mutation requires an argument of type `UpdateProjectMemberVariables`:
const updateProjectMemberVars: UpdateProjectMemberVariables = {
  id: ..., 
  role: ..., 
};

// Call the `updateProjectMemberRef()` function to get a reference to the mutation.
const ref = updateProjectMemberRef(updateProjectMemberVars);
// Variables can be defined inline as well.
const ref = updateProjectMemberRef({ id: ..., role: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateProjectMemberRef(dataConnect, updateProjectMemberVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.projectMember_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.projectMember_update);
});
```

## DeleteProjectMemberByProjectAndUser
You can execute the `DeleteProjectMemberByProjectAndUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteProjectMemberByProjectAndUser(vars: DeleteProjectMemberByProjectAndUserVariables): MutationPromise<DeleteProjectMemberByProjectAndUserData, DeleteProjectMemberByProjectAndUserVariables>;

interface DeleteProjectMemberByProjectAndUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProjectMemberByProjectAndUserVariables): MutationRef<DeleteProjectMemberByProjectAndUserData, DeleteProjectMemberByProjectAndUserVariables>;
}
export const deleteProjectMemberByProjectAndUserRef: DeleteProjectMemberByProjectAndUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteProjectMemberByProjectAndUser(dc: DataConnect, vars: DeleteProjectMemberByProjectAndUserVariables): MutationPromise<DeleteProjectMemberByProjectAndUserData, DeleteProjectMemberByProjectAndUserVariables>;

interface DeleteProjectMemberByProjectAndUserRef {
  ...
  (dc: DataConnect, vars: DeleteProjectMemberByProjectAndUserVariables): MutationRef<DeleteProjectMemberByProjectAndUserData, DeleteProjectMemberByProjectAndUserVariables>;
}
export const deleteProjectMemberByProjectAndUserRef: DeleteProjectMemberByProjectAndUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteProjectMemberByProjectAndUserRef:
```typescript
const name = deleteProjectMemberByProjectAndUserRef.operationName;
console.log(name);
```

### Variables
The `DeleteProjectMemberByProjectAndUser` mutation requires an argument of type `DeleteProjectMemberByProjectAndUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteProjectMemberByProjectAndUserVariables {
  projectId: UUIDString;
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteProjectMemberByProjectAndUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteProjectMemberByProjectAndUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteProjectMemberByProjectAndUserData {
  projectMember_deleteMany: number;
}
```
### Using `DeleteProjectMemberByProjectAndUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteProjectMemberByProjectAndUser, DeleteProjectMemberByProjectAndUserVariables } from '@strata/dataconnect-web';

// The `DeleteProjectMemberByProjectAndUser` mutation requires an argument of type `DeleteProjectMemberByProjectAndUserVariables`:
const deleteProjectMemberByProjectAndUserVars: DeleteProjectMemberByProjectAndUserVariables = {
  projectId: ..., 
  userId: ..., 
};

// Call the `deleteProjectMemberByProjectAndUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteProjectMemberByProjectAndUser(deleteProjectMemberByProjectAndUserVars);
// Variables can be defined inline as well.
const { data } = await deleteProjectMemberByProjectAndUser({ projectId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteProjectMemberByProjectAndUser(dataConnect, deleteProjectMemberByProjectAndUserVars);

console.log(data.projectMember_deleteMany);

// Or, you can use the `Promise` API.
deleteProjectMemberByProjectAndUser(deleteProjectMemberByProjectAndUserVars).then((response) => {
  const data = response.data;
  console.log(data.projectMember_deleteMany);
});
```

### Using `DeleteProjectMemberByProjectAndUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteProjectMemberByProjectAndUserRef, DeleteProjectMemberByProjectAndUserVariables } from '@strata/dataconnect-web';

// The `DeleteProjectMemberByProjectAndUser` mutation requires an argument of type `DeleteProjectMemberByProjectAndUserVariables`:
const deleteProjectMemberByProjectAndUserVars: DeleteProjectMemberByProjectAndUserVariables = {
  projectId: ..., 
  userId: ..., 
};

// Call the `deleteProjectMemberByProjectAndUserRef()` function to get a reference to the mutation.
const ref = deleteProjectMemberByProjectAndUserRef(deleteProjectMemberByProjectAndUserVars);
// Variables can be defined inline as well.
const ref = deleteProjectMemberByProjectAndUserRef({ projectId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteProjectMemberByProjectAndUserRef(dataConnect, deleteProjectMemberByProjectAndUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.projectMember_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.projectMember_deleteMany);
});
```

## DeleteProjectMembersByOrgAndUser
You can execute the `DeleteProjectMembersByOrgAndUser` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteProjectMembersByOrgAndUser(vars: DeleteProjectMembersByOrgAndUserVariables): MutationPromise<DeleteProjectMembersByOrgAndUserData, DeleteProjectMembersByOrgAndUserVariables>;

interface DeleteProjectMembersByOrgAndUserRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteProjectMembersByOrgAndUserVariables): MutationRef<DeleteProjectMembersByOrgAndUserData, DeleteProjectMembersByOrgAndUserVariables>;
}
export const deleteProjectMembersByOrgAndUserRef: DeleteProjectMembersByOrgAndUserRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteProjectMembersByOrgAndUser(dc: DataConnect, vars: DeleteProjectMembersByOrgAndUserVariables): MutationPromise<DeleteProjectMembersByOrgAndUserData, DeleteProjectMembersByOrgAndUserVariables>;

interface DeleteProjectMembersByOrgAndUserRef {
  ...
  (dc: DataConnect, vars: DeleteProjectMembersByOrgAndUserVariables): MutationRef<DeleteProjectMembersByOrgAndUserData, DeleteProjectMembersByOrgAndUserVariables>;
}
export const deleteProjectMembersByOrgAndUserRef: DeleteProjectMembersByOrgAndUserRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteProjectMembersByOrgAndUserRef:
```typescript
const name = deleteProjectMembersByOrgAndUserRef.operationName;
console.log(name);
```

### Variables
The `DeleteProjectMembersByOrgAndUser` mutation requires an argument of type `DeleteProjectMembersByOrgAndUserVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteProjectMembersByOrgAndUserVariables {
  organizationId: UUIDString;
  userId: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteProjectMembersByOrgAndUser` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteProjectMembersByOrgAndUserData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteProjectMembersByOrgAndUserData {
  projectMember_deleteMany: number;
}
```
### Using `DeleteProjectMembersByOrgAndUser`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteProjectMembersByOrgAndUser, DeleteProjectMembersByOrgAndUserVariables } from '@strata/dataconnect-web';

// The `DeleteProjectMembersByOrgAndUser` mutation requires an argument of type `DeleteProjectMembersByOrgAndUserVariables`:
const deleteProjectMembersByOrgAndUserVars: DeleteProjectMembersByOrgAndUserVariables = {
  organizationId: ..., 
  userId: ..., 
};

// Call the `deleteProjectMembersByOrgAndUser()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteProjectMembersByOrgAndUser(deleteProjectMembersByOrgAndUserVars);
// Variables can be defined inline as well.
const { data } = await deleteProjectMembersByOrgAndUser({ organizationId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteProjectMembersByOrgAndUser(dataConnect, deleteProjectMembersByOrgAndUserVars);

console.log(data.projectMember_deleteMany);

// Or, you can use the `Promise` API.
deleteProjectMembersByOrgAndUser(deleteProjectMembersByOrgAndUserVars).then((response) => {
  const data = response.data;
  console.log(data.projectMember_deleteMany);
});
```

### Using `DeleteProjectMembersByOrgAndUser`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteProjectMembersByOrgAndUserRef, DeleteProjectMembersByOrgAndUserVariables } from '@strata/dataconnect-web';

// The `DeleteProjectMembersByOrgAndUser` mutation requires an argument of type `DeleteProjectMembersByOrgAndUserVariables`:
const deleteProjectMembersByOrgAndUserVars: DeleteProjectMembersByOrgAndUserVariables = {
  organizationId: ..., 
  userId: ..., 
};

// Call the `deleteProjectMembersByOrgAndUserRef()` function to get a reference to the mutation.
const ref = deleteProjectMembersByOrgAndUserRef(deleteProjectMembersByOrgAndUserVars);
// Variables can be defined inline as well.
const ref = deleteProjectMembersByOrgAndUserRef({ organizationId: ..., userId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteProjectMembersByOrgAndUserRef(dataConnect, deleteProjectMembersByOrgAndUserVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.projectMember_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.projectMember_deleteMany);
});
```

## CreateLabel
You can execute the `CreateLabel` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createLabel(vars: CreateLabelVariables): MutationPromise<CreateLabelData, CreateLabelVariables>;

interface CreateLabelRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateLabelVariables): MutationRef<CreateLabelData, CreateLabelVariables>;
}
export const createLabelRef: CreateLabelRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createLabel(dc: DataConnect, vars: CreateLabelVariables): MutationPromise<CreateLabelData, CreateLabelVariables>;

interface CreateLabelRef {
  ...
  (dc: DataConnect, vars: CreateLabelVariables): MutationRef<CreateLabelData, CreateLabelVariables>;
}
export const createLabelRef: CreateLabelRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createLabelRef:
```typescript
const name = createLabelRef.operationName;
console.log(name);
```

### Variables
The `CreateLabel` mutation requires an argument of type `CreateLabelVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateLabelVariables {
  organizationId: UUIDString;
  projectId?: UUIDString | null;
  name: string;
  color: string;
}
```
### Return Type
Recall that executing the `CreateLabel` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateLabelData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateLabelData {
  label_insert: Label_Key;
}
```
### Using `CreateLabel`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createLabel, CreateLabelVariables } from '@strata/dataconnect-web';

// The `CreateLabel` mutation requires an argument of type `CreateLabelVariables`:
const createLabelVars: CreateLabelVariables = {
  organizationId: ..., 
  projectId: ..., // optional
  name: ..., 
  color: ..., 
};

// Call the `createLabel()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createLabel(createLabelVars);
// Variables can be defined inline as well.
const { data } = await createLabel({ organizationId: ..., projectId: ..., name: ..., color: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createLabel(dataConnect, createLabelVars);

console.log(data.label_insert);

// Or, you can use the `Promise` API.
createLabel(createLabelVars).then((response) => {
  const data = response.data;
  console.log(data.label_insert);
});
```

### Using `CreateLabel`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createLabelRef, CreateLabelVariables } from '@strata/dataconnect-web';

// The `CreateLabel` mutation requires an argument of type `CreateLabelVariables`:
const createLabelVars: CreateLabelVariables = {
  organizationId: ..., 
  projectId: ..., // optional
  name: ..., 
  color: ..., 
};

// Call the `createLabelRef()` function to get a reference to the mutation.
const ref = createLabelRef(createLabelVars);
// Variables can be defined inline as well.
const ref = createLabelRef({ organizationId: ..., projectId: ..., name: ..., color: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createLabelRef(dataConnect, createLabelVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.label_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.label_insert);
});
```

## UpdateLabel
You can execute the `UpdateLabel` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateLabel(vars: UpdateLabelVariables): MutationPromise<UpdateLabelData, UpdateLabelVariables>;

interface UpdateLabelRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateLabelVariables): MutationRef<UpdateLabelData, UpdateLabelVariables>;
}
export const updateLabelRef: UpdateLabelRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateLabel(dc: DataConnect, vars: UpdateLabelVariables): MutationPromise<UpdateLabelData, UpdateLabelVariables>;

interface UpdateLabelRef {
  ...
  (dc: DataConnect, vars: UpdateLabelVariables): MutationRef<UpdateLabelData, UpdateLabelVariables>;
}
export const updateLabelRef: UpdateLabelRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateLabelRef:
```typescript
const name = updateLabelRef.operationName;
console.log(name);
```

### Variables
The `UpdateLabel` mutation requires an argument of type `UpdateLabelVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateLabelVariables {
  id: UUIDString;
  name?: string | null;
  color?: string | null;
}
```
### Return Type
Recall that executing the `UpdateLabel` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateLabelData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateLabelData {
  label_update?: Label_Key | null;
}
```
### Using `UpdateLabel`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateLabel, UpdateLabelVariables } from '@strata/dataconnect-web';

// The `UpdateLabel` mutation requires an argument of type `UpdateLabelVariables`:
const updateLabelVars: UpdateLabelVariables = {
  id: ..., 
  name: ..., // optional
  color: ..., // optional
};

// Call the `updateLabel()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateLabel(updateLabelVars);
// Variables can be defined inline as well.
const { data } = await updateLabel({ id: ..., name: ..., color: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateLabel(dataConnect, updateLabelVars);

console.log(data.label_update);

// Or, you can use the `Promise` API.
updateLabel(updateLabelVars).then((response) => {
  const data = response.data;
  console.log(data.label_update);
});
```

### Using `UpdateLabel`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateLabelRef, UpdateLabelVariables } from '@strata/dataconnect-web';

// The `UpdateLabel` mutation requires an argument of type `UpdateLabelVariables`:
const updateLabelVars: UpdateLabelVariables = {
  id: ..., 
  name: ..., // optional
  color: ..., // optional
};

// Call the `updateLabelRef()` function to get a reference to the mutation.
const ref = updateLabelRef(updateLabelVars);
// Variables can be defined inline as well.
const ref = updateLabelRef({ id: ..., name: ..., color: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateLabelRef(dataConnect, updateLabelVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.label_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.label_update);
});
```

## DeleteLabel
You can execute the `DeleteLabel` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteLabel(vars: DeleteLabelVariables): MutationPromise<DeleteLabelData, DeleteLabelVariables>;

interface DeleteLabelRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteLabelVariables): MutationRef<DeleteLabelData, DeleteLabelVariables>;
}
export const deleteLabelRef: DeleteLabelRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteLabel(dc: DataConnect, vars: DeleteLabelVariables): MutationPromise<DeleteLabelData, DeleteLabelVariables>;

interface DeleteLabelRef {
  ...
  (dc: DataConnect, vars: DeleteLabelVariables): MutationRef<DeleteLabelData, DeleteLabelVariables>;
}
export const deleteLabelRef: DeleteLabelRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteLabelRef:
```typescript
const name = deleteLabelRef.operationName;
console.log(name);
```

### Variables
The `DeleteLabel` mutation requires an argument of type `DeleteLabelVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteLabelVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteLabel` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteLabelData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteLabelData {
  label_delete?: Label_Key | null;
}
```
### Using `DeleteLabel`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteLabel, DeleteLabelVariables } from '@strata/dataconnect-web';

// The `DeleteLabel` mutation requires an argument of type `DeleteLabelVariables`:
const deleteLabelVars: DeleteLabelVariables = {
  id: ..., 
};

// Call the `deleteLabel()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteLabel(deleteLabelVars);
// Variables can be defined inline as well.
const { data } = await deleteLabel({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteLabel(dataConnect, deleteLabelVars);

console.log(data.label_delete);

// Or, you can use the `Promise` API.
deleteLabel(deleteLabelVars).then((response) => {
  const data = response.data;
  console.log(data.label_delete);
});
```

### Using `DeleteLabel`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteLabelRef, DeleteLabelVariables } from '@strata/dataconnect-web';

// The `DeleteLabel` mutation requires an argument of type `DeleteLabelVariables`:
const deleteLabelVars: DeleteLabelVariables = {
  id: ..., 
};

// Call the `deleteLabelRef()` function to get a reference to the mutation.
const ref = deleteLabelRef(deleteLabelVars);
// Variables can be defined inline as well.
const ref = deleteLabelRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteLabelRef(dataConnect, deleteLabelVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.label_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.label_delete);
});
```

## CreateTask
You can execute the `CreateTask` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createTask(vars: CreateTaskVariables): MutationPromise<CreateTaskData, CreateTaskVariables>;

interface CreateTaskRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTaskVariables): MutationRef<CreateTaskData, CreateTaskVariables>;
}
export const createTaskRef: CreateTaskRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTask(dc: DataConnect, vars: CreateTaskVariables): MutationPromise<CreateTaskData, CreateTaskVariables>;

interface CreateTaskRef {
  ...
  (dc: DataConnect, vars: CreateTaskVariables): MutationRef<CreateTaskData, CreateTaskVariables>;
}
export const createTaskRef: CreateTaskRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTaskRef:
```typescript
const name = createTaskRef.operationName;
console.log(name);
```

### Variables
The `CreateTask` mutation requires an argument of type `CreateTaskVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTaskVariables {
  id: UUIDString;
  organizationId: UUIDString;
  projectId: UUIDString;
  identifier: string;
  title: string;
  description?: string | null;
  status: string;
  priority: Priority;
  order: number;
  assigneeId?: UUIDString | null;
  reporterId: UUIDString;
  startDate?: TimestampString | null;
  dueDate?: TimestampString | null;
  estimatedHours?: number | null;
  completedAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `CreateTask` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTaskData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTaskData {
  task_insert: Task_Key;
}
```
### Using `CreateTask`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTask, CreateTaskVariables } from '@strata/dataconnect-web';

// The `CreateTask` mutation requires an argument of type `CreateTaskVariables`:
const createTaskVars: CreateTaskVariables = {
  id: ..., 
  organizationId: ..., 
  projectId: ..., 
  identifier: ..., 
  title: ..., 
  description: ..., // optional
  status: ..., 
  priority: ..., 
  order: ..., 
  assigneeId: ..., // optional
  reporterId: ..., 
  startDate: ..., // optional
  dueDate: ..., // optional
  estimatedHours: ..., // optional
  completedAt: ..., // optional
};

// Call the `createTask()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTask(createTaskVars);
// Variables can be defined inline as well.
const { data } = await createTask({ id: ..., organizationId: ..., projectId: ..., identifier: ..., title: ..., description: ..., status: ..., priority: ..., order: ..., assigneeId: ..., reporterId: ..., startDate: ..., dueDate: ..., estimatedHours: ..., completedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTask(dataConnect, createTaskVars);

console.log(data.task_insert);

// Or, you can use the `Promise` API.
createTask(createTaskVars).then((response) => {
  const data = response.data;
  console.log(data.task_insert);
});
```

### Using `CreateTask`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTaskRef, CreateTaskVariables } from '@strata/dataconnect-web';

// The `CreateTask` mutation requires an argument of type `CreateTaskVariables`:
const createTaskVars: CreateTaskVariables = {
  id: ..., 
  organizationId: ..., 
  projectId: ..., 
  identifier: ..., 
  title: ..., 
  description: ..., // optional
  status: ..., 
  priority: ..., 
  order: ..., 
  assigneeId: ..., // optional
  reporterId: ..., 
  startDate: ..., // optional
  dueDate: ..., // optional
  estimatedHours: ..., // optional
  completedAt: ..., // optional
};

// Call the `createTaskRef()` function to get a reference to the mutation.
const ref = createTaskRef(createTaskVars);
// Variables can be defined inline as well.
const ref = createTaskRef({ id: ..., organizationId: ..., projectId: ..., identifier: ..., title: ..., description: ..., status: ..., priority: ..., order: ..., assigneeId: ..., reporterId: ..., startDate: ..., dueDate: ..., estimatedHours: ..., completedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTaskRef(dataConnect, createTaskVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.task_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.task_insert);
});
```

## UpdateTask
You can execute the `UpdateTask` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTask(vars: UpdateTaskVariables): MutationPromise<UpdateTaskData, UpdateTaskVariables>;

interface UpdateTaskRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTaskVariables): MutationRef<UpdateTaskData, UpdateTaskVariables>;
}
export const updateTaskRef: UpdateTaskRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTask(dc: DataConnect, vars: UpdateTaskVariables): MutationPromise<UpdateTaskData, UpdateTaskVariables>;

interface UpdateTaskRef {
  ...
  (dc: DataConnect, vars: UpdateTaskVariables): MutationRef<UpdateTaskData, UpdateTaskVariables>;
}
export const updateTaskRef: UpdateTaskRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTaskRef:
```typescript
const name = updateTaskRef.operationName;
console.log(name);
```

### Variables
The `UpdateTask` mutation requires an argument of type `UpdateTaskVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTaskVariables {
  id: UUIDString;
  title?: string | null;
  description?: string | null;
  status?: string | null;
  priority?: Priority | null;
  order?: number | null;
  assigneeId?: UUIDString | null;
  startDate?: TimestampString | null;
  dueDate?: TimestampString | null;
  estimatedHours?: number | null;
  completedAt?: TimestampString | null;
  deadlineReminderSentAt?: TimestampString | null;
  deletedAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `UpdateTask` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTaskData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTaskData {
  task_update?: Task_Key | null;
}
```
### Using `UpdateTask`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTask, UpdateTaskVariables } from '@strata/dataconnect-web';

// The `UpdateTask` mutation requires an argument of type `UpdateTaskVariables`:
const updateTaskVars: UpdateTaskVariables = {
  id: ..., 
  title: ..., // optional
  description: ..., // optional
  status: ..., // optional
  priority: ..., // optional
  order: ..., // optional
  assigneeId: ..., // optional
  startDate: ..., // optional
  dueDate: ..., // optional
  estimatedHours: ..., // optional
  completedAt: ..., // optional
  deadlineReminderSentAt: ..., // optional
  deletedAt: ..., // optional
};

// Call the `updateTask()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTask(updateTaskVars);
// Variables can be defined inline as well.
const { data } = await updateTask({ id: ..., title: ..., description: ..., status: ..., priority: ..., order: ..., assigneeId: ..., startDate: ..., dueDate: ..., estimatedHours: ..., completedAt: ..., deadlineReminderSentAt: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTask(dataConnect, updateTaskVars);

console.log(data.task_update);

// Or, you can use the `Promise` API.
updateTask(updateTaskVars).then((response) => {
  const data = response.data;
  console.log(data.task_update);
});
```

### Using `UpdateTask`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTaskRef, UpdateTaskVariables } from '@strata/dataconnect-web';

// The `UpdateTask` mutation requires an argument of type `UpdateTaskVariables`:
const updateTaskVars: UpdateTaskVariables = {
  id: ..., 
  title: ..., // optional
  description: ..., // optional
  status: ..., // optional
  priority: ..., // optional
  order: ..., // optional
  assigneeId: ..., // optional
  startDate: ..., // optional
  dueDate: ..., // optional
  estimatedHours: ..., // optional
  completedAt: ..., // optional
  deadlineReminderSentAt: ..., // optional
  deletedAt: ..., // optional
};

// Call the `updateTaskRef()` function to get a reference to the mutation.
const ref = updateTaskRef(updateTaskVars);
// Variables can be defined inline as well.
const ref = updateTaskRef({ id: ..., title: ..., description: ..., status: ..., priority: ..., order: ..., assigneeId: ..., startDate: ..., dueDate: ..., estimatedHours: ..., completedAt: ..., deadlineReminderSentAt: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTaskRef(dataConnect, updateTaskVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.task_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.task_update);
});
```

## SoftDeleteTasksByProject
You can execute the `SoftDeleteTasksByProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
softDeleteTasksByProject(vars: SoftDeleteTasksByProjectVariables): MutationPromise<SoftDeleteTasksByProjectData, SoftDeleteTasksByProjectVariables>;

interface SoftDeleteTasksByProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: SoftDeleteTasksByProjectVariables): MutationRef<SoftDeleteTasksByProjectData, SoftDeleteTasksByProjectVariables>;
}
export const softDeleteTasksByProjectRef: SoftDeleteTasksByProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
softDeleteTasksByProject(dc: DataConnect, vars: SoftDeleteTasksByProjectVariables): MutationPromise<SoftDeleteTasksByProjectData, SoftDeleteTasksByProjectVariables>;

interface SoftDeleteTasksByProjectRef {
  ...
  (dc: DataConnect, vars: SoftDeleteTasksByProjectVariables): MutationRef<SoftDeleteTasksByProjectData, SoftDeleteTasksByProjectVariables>;
}
export const softDeleteTasksByProjectRef: SoftDeleteTasksByProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the softDeleteTasksByProjectRef:
```typescript
const name = softDeleteTasksByProjectRef.operationName;
console.log(name);
```

### Variables
The `SoftDeleteTasksByProject` mutation requires an argument of type `SoftDeleteTasksByProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface SoftDeleteTasksByProjectVariables {
  projectId: UUIDString;
  deletedAt: TimestampString;
}
```
### Return Type
Recall that executing the `SoftDeleteTasksByProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `SoftDeleteTasksByProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface SoftDeleteTasksByProjectData {
  task_updateMany: number;
}
```
### Using `SoftDeleteTasksByProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, softDeleteTasksByProject, SoftDeleteTasksByProjectVariables } from '@strata/dataconnect-web';

// The `SoftDeleteTasksByProject` mutation requires an argument of type `SoftDeleteTasksByProjectVariables`:
const softDeleteTasksByProjectVars: SoftDeleteTasksByProjectVariables = {
  projectId: ..., 
  deletedAt: ..., 
};

// Call the `softDeleteTasksByProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await softDeleteTasksByProject(softDeleteTasksByProjectVars);
// Variables can be defined inline as well.
const { data } = await softDeleteTasksByProject({ projectId: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await softDeleteTasksByProject(dataConnect, softDeleteTasksByProjectVars);

console.log(data.task_updateMany);

// Or, you can use the `Promise` API.
softDeleteTasksByProject(softDeleteTasksByProjectVars).then((response) => {
  const data = response.data;
  console.log(data.task_updateMany);
});
```

### Using `SoftDeleteTasksByProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, softDeleteTasksByProjectRef, SoftDeleteTasksByProjectVariables } from '@strata/dataconnect-web';

// The `SoftDeleteTasksByProject` mutation requires an argument of type `SoftDeleteTasksByProjectVariables`:
const softDeleteTasksByProjectVars: SoftDeleteTasksByProjectVariables = {
  projectId: ..., 
  deletedAt: ..., 
};

// Call the `softDeleteTasksByProjectRef()` function to get a reference to the mutation.
const ref = softDeleteTasksByProjectRef(softDeleteTasksByProjectVars);
// Variables can be defined inline as well.
const ref = softDeleteTasksByProjectRef({ projectId: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = softDeleteTasksByProjectRef(dataConnect, softDeleteTasksByProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.task_updateMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.task_updateMany);
});
```

## ClaimTaskDeadlineReminder
You can execute the `ClaimTaskDeadlineReminder` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
claimTaskDeadlineReminder(vars: ClaimTaskDeadlineReminderVariables): MutationPromise<ClaimTaskDeadlineReminderData, ClaimTaskDeadlineReminderVariables>;

interface ClaimTaskDeadlineReminderRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ClaimTaskDeadlineReminderVariables): MutationRef<ClaimTaskDeadlineReminderData, ClaimTaskDeadlineReminderVariables>;
}
export const claimTaskDeadlineReminderRef: ClaimTaskDeadlineReminderRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
claimTaskDeadlineReminder(dc: DataConnect, vars: ClaimTaskDeadlineReminderVariables): MutationPromise<ClaimTaskDeadlineReminderData, ClaimTaskDeadlineReminderVariables>;

interface ClaimTaskDeadlineReminderRef {
  ...
  (dc: DataConnect, vars: ClaimTaskDeadlineReminderVariables): MutationRef<ClaimTaskDeadlineReminderData, ClaimTaskDeadlineReminderVariables>;
}
export const claimTaskDeadlineReminderRef: ClaimTaskDeadlineReminderRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the claimTaskDeadlineReminderRef:
```typescript
const name = claimTaskDeadlineReminderRef.operationName;
console.log(name);
```

### Variables
The `ClaimTaskDeadlineReminder` mutation requires an argument of type `ClaimTaskDeadlineReminderVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ClaimTaskDeadlineReminderVariables {
  id: UUIDString;
  now: TimestampString;
}
```
### Return Type
Recall that executing the `ClaimTaskDeadlineReminder` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ClaimTaskDeadlineReminderData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ClaimTaskDeadlineReminderData {
  task_updateMany: number;
}
```
### Using `ClaimTaskDeadlineReminder`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, claimTaskDeadlineReminder, ClaimTaskDeadlineReminderVariables } from '@strata/dataconnect-web';

// The `ClaimTaskDeadlineReminder` mutation requires an argument of type `ClaimTaskDeadlineReminderVariables`:
const claimTaskDeadlineReminderVars: ClaimTaskDeadlineReminderVariables = {
  id: ..., 
  now: ..., 
};

// Call the `claimTaskDeadlineReminder()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await claimTaskDeadlineReminder(claimTaskDeadlineReminderVars);
// Variables can be defined inline as well.
const { data } = await claimTaskDeadlineReminder({ id: ..., now: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await claimTaskDeadlineReminder(dataConnect, claimTaskDeadlineReminderVars);

console.log(data.task_updateMany);

// Or, you can use the `Promise` API.
claimTaskDeadlineReminder(claimTaskDeadlineReminderVars).then((response) => {
  const data = response.data;
  console.log(data.task_updateMany);
});
```

### Using `ClaimTaskDeadlineReminder`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, claimTaskDeadlineReminderRef, ClaimTaskDeadlineReminderVariables } from '@strata/dataconnect-web';

// The `ClaimTaskDeadlineReminder` mutation requires an argument of type `ClaimTaskDeadlineReminderVariables`:
const claimTaskDeadlineReminderVars: ClaimTaskDeadlineReminderVariables = {
  id: ..., 
  now: ..., 
};

// Call the `claimTaskDeadlineReminderRef()` function to get a reference to the mutation.
const ref = claimTaskDeadlineReminderRef(claimTaskDeadlineReminderVars);
// Variables can be defined inline as well.
const ref = claimTaskDeadlineReminderRef({ id: ..., now: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = claimTaskDeadlineReminderRef(dataConnect, claimTaskDeadlineReminderVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.task_updateMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.task_updateMany);
});
```

## AddTaskLabel
You can execute the `AddTaskLabel` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
addTaskLabel(vars: AddTaskLabelVariables): MutationPromise<AddTaskLabelData, AddTaskLabelVariables>;

interface AddTaskLabelRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: AddTaskLabelVariables): MutationRef<AddTaskLabelData, AddTaskLabelVariables>;
}
export const addTaskLabelRef: AddTaskLabelRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
addTaskLabel(dc: DataConnect, vars: AddTaskLabelVariables): MutationPromise<AddTaskLabelData, AddTaskLabelVariables>;

interface AddTaskLabelRef {
  ...
  (dc: DataConnect, vars: AddTaskLabelVariables): MutationRef<AddTaskLabelData, AddTaskLabelVariables>;
}
export const addTaskLabelRef: AddTaskLabelRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the addTaskLabelRef:
```typescript
const name = addTaskLabelRef.operationName;
console.log(name);
```

### Variables
The `AddTaskLabel` mutation requires an argument of type `AddTaskLabelVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface AddTaskLabelVariables {
  taskId: UUIDString;
  labelId: UUIDString;
}
```
### Return Type
Recall that executing the `AddTaskLabel` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `AddTaskLabelData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface AddTaskLabelData {
  taskLabel_upsert: TaskLabel_Key;
}
```
### Using `AddTaskLabel`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, addTaskLabel, AddTaskLabelVariables } from '@strata/dataconnect-web';

// The `AddTaskLabel` mutation requires an argument of type `AddTaskLabelVariables`:
const addTaskLabelVars: AddTaskLabelVariables = {
  taskId: ..., 
  labelId: ..., 
};

// Call the `addTaskLabel()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await addTaskLabel(addTaskLabelVars);
// Variables can be defined inline as well.
const { data } = await addTaskLabel({ taskId: ..., labelId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await addTaskLabel(dataConnect, addTaskLabelVars);

console.log(data.taskLabel_upsert);

// Or, you can use the `Promise` API.
addTaskLabel(addTaskLabelVars).then((response) => {
  const data = response.data;
  console.log(data.taskLabel_upsert);
});
```

### Using `AddTaskLabel`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, addTaskLabelRef, AddTaskLabelVariables } from '@strata/dataconnect-web';

// The `AddTaskLabel` mutation requires an argument of type `AddTaskLabelVariables`:
const addTaskLabelVars: AddTaskLabelVariables = {
  taskId: ..., 
  labelId: ..., 
};

// Call the `addTaskLabelRef()` function to get a reference to the mutation.
const ref = addTaskLabelRef(addTaskLabelVars);
// Variables can be defined inline as well.
const ref = addTaskLabelRef({ taskId: ..., labelId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = addTaskLabelRef(dataConnect, addTaskLabelVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.taskLabel_upsert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.taskLabel_upsert);
});
```

## RemoveTaskLabelsByTask
You can execute the `RemoveTaskLabelsByTask` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
removeTaskLabelsByTask(vars: RemoveTaskLabelsByTaskVariables): MutationPromise<RemoveTaskLabelsByTaskData, RemoveTaskLabelsByTaskVariables>;

interface RemoveTaskLabelsByTaskRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: RemoveTaskLabelsByTaskVariables): MutationRef<RemoveTaskLabelsByTaskData, RemoveTaskLabelsByTaskVariables>;
}
export const removeTaskLabelsByTaskRef: RemoveTaskLabelsByTaskRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
removeTaskLabelsByTask(dc: DataConnect, vars: RemoveTaskLabelsByTaskVariables): MutationPromise<RemoveTaskLabelsByTaskData, RemoveTaskLabelsByTaskVariables>;

interface RemoveTaskLabelsByTaskRef {
  ...
  (dc: DataConnect, vars: RemoveTaskLabelsByTaskVariables): MutationRef<RemoveTaskLabelsByTaskData, RemoveTaskLabelsByTaskVariables>;
}
export const removeTaskLabelsByTaskRef: RemoveTaskLabelsByTaskRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the removeTaskLabelsByTaskRef:
```typescript
const name = removeTaskLabelsByTaskRef.operationName;
console.log(name);
```

### Variables
The `RemoveTaskLabelsByTask` mutation requires an argument of type `RemoveTaskLabelsByTaskVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface RemoveTaskLabelsByTaskVariables {
  taskId: UUIDString;
}
```
### Return Type
Recall that executing the `RemoveTaskLabelsByTask` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `RemoveTaskLabelsByTaskData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface RemoveTaskLabelsByTaskData {
  taskLabel_deleteMany: number;
}
```
### Using `RemoveTaskLabelsByTask`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, removeTaskLabelsByTask, RemoveTaskLabelsByTaskVariables } from '@strata/dataconnect-web';

// The `RemoveTaskLabelsByTask` mutation requires an argument of type `RemoveTaskLabelsByTaskVariables`:
const removeTaskLabelsByTaskVars: RemoveTaskLabelsByTaskVariables = {
  taskId: ..., 
};

// Call the `removeTaskLabelsByTask()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await removeTaskLabelsByTask(removeTaskLabelsByTaskVars);
// Variables can be defined inline as well.
const { data } = await removeTaskLabelsByTask({ taskId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await removeTaskLabelsByTask(dataConnect, removeTaskLabelsByTaskVars);

console.log(data.taskLabel_deleteMany);

// Or, you can use the `Promise` API.
removeTaskLabelsByTask(removeTaskLabelsByTaskVars).then((response) => {
  const data = response.data;
  console.log(data.taskLabel_deleteMany);
});
```

### Using `RemoveTaskLabelsByTask`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, removeTaskLabelsByTaskRef, RemoveTaskLabelsByTaskVariables } from '@strata/dataconnect-web';

// The `RemoveTaskLabelsByTask` mutation requires an argument of type `RemoveTaskLabelsByTaskVariables`:
const removeTaskLabelsByTaskVars: RemoveTaskLabelsByTaskVariables = {
  taskId: ..., 
};

// Call the `removeTaskLabelsByTaskRef()` function to get a reference to the mutation.
const ref = removeTaskLabelsByTaskRef(removeTaskLabelsByTaskVars);
// Variables can be defined inline as well.
const ref = removeTaskLabelsByTaskRef({ taskId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = removeTaskLabelsByTaskRef(dataConnect, removeTaskLabelsByTaskVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.taskLabel_deleteMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.taskLabel_deleteMany);
});
```

## CreateTaskChecklist
You can execute the `CreateTaskChecklist` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createTaskChecklist(vars: CreateTaskChecklistVariables): MutationPromise<CreateTaskChecklistData, CreateTaskChecklistVariables>;

interface CreateTaskChecklistRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTaskChecklistVariables): MutationRef<CreateTaskChecklistData, CreateTaskChecklistVariables>;
}
export const createTaskChecklistRef: CreateTaskChecklistRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTaskChecklist(dc: DataConnect, vars: CreateTaskChecklistVariables): MutationPromise<CreateTaskChecklistData, CreateTaskChecklistVariables>;

interface CreateTaskChecklistRef {
  ...
  (dc: DataConnect, vars: CreateTaskChecklistVariables): MutationRef<CreateTaskChecklistData, CreateTaskChecklistVariables>;
}
export const createTaskChecklistRef: CreateTaskChecklistRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTaskChecklistRef:
```typescript
const name = createTaskChecklistRef.operationName;
console.log(name);
```

### Variables
The `CreateTaskChecklist` mutation requires an argument of type `CreateTaskChecklistVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTaskChecklistVariables {
  id: UUIDString;
  organizationId: UUIDString;
  projectId: UUIDString;
  taskId: UUIDString;
  title: string;
}
```
### Return Type
Recall that executing the `CreateTaskChecklist` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTaskChecklistData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTaskChecklistData {
  taskChecklist_insert: TaskChecklist_Key;
}
```
### Using `CreateTaskChecklist`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTaskChecklist, CreateTaskChecklistVariables } from '@strata/dataconnect-web';

// The `CreateTaskChecklist` mutation requires an argument of type `CreateTaskChecklistVariables`:
const createTaskChecklistVars: CreateTaskChecklistVariables = {
  id: ..., 
  organizationId: ..., 
  projectId: ..., 
  taskId: ..., 
  title: ..., 
};

// Call the `createTaskChecklist()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTaskChecklist(createTaskChecklistVars);
// Variables can be defined inline as well.
const { data } = await createTaskChecklist({ id: ..., organizationId: ..., projectId: ..., taskId: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTaskChecklist(dataConnect, createTaskChecklistVars);

console.log(data.taskChecklist_insert);

// Or, you can use the `Promise` API.
createTaskChecklist(createTaskChecklistVars).then((response) => {
  const data = response.data;
  console.log(data.taskChecklist_insert);
});
```

### Using `CreateTaskChecklist`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTaskChecklistRef, CreateTaskChecklistVariables } from '@strata/dataconnect-web';

// The `CreateTaskChecklist` mutation requires an argument of type `CreateTaskChecklistVariables`:
const createTaskChecklistVars: CreateTaskChecklistVariables = {
  id: ..., 
  organizationId: ..., 
  projectId: ..., 
  taskId: ..., 
  title: ..., 
};

// Call the `createTaskChecklistRef()` function to get a reference to the mutation.
const ref = createTaskChecklistRef(createTaskChecklistVars);
// Variables can be defined inline as well.
const ref = createTaskChecklistRef({ id: ..., organizationId: ..., projectId: ..., taskId: ..., title: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTaskChecklistRef(dataConnect, createTaskChecklistVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.taskChecklist_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.taskChecklist_insert);
});
```

## CreateTaskChecklistItem
You can execute the `CreateTaskChecklistItem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createTaskChecklistItem(vars: CreateTaskChecklistItemVariables): MutationPromise<CreateTaskChecklistItemData, CreateTaskChecklistItemVariables>;

interface CreateTaskChecklistItemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTaskChecklistItemVariables): MutationRef<CreateTaskChecklistItemData, CreateTaskChecklistItemVariables>;
}
export const createTaskChecklistItemRef: CreateTaskChecklistItemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTaskChecklistItem(dc: DataConnect, vars: CreateTaskChecklistItemVariables): MutationPromise<CreateTaskChecklistItemData, CreateTaskChecklistItemVariables>;

interface CreateTaskChecklistItemRef {
  ...
  (dc: DataConnect, vars: CreateTaskChecklistItemVariables): MutationRef<CreateTaskChecklistItemData, CreateTaskChecklistItemVariables>;
}
export const createTaskChecklistItemRef: CreateTaskChecklistItemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTaskChecklistItemRef:
```typescript
const name = createTaskChecklistItemRef.operationName;
console.log(name);
```

### Variables
The `CreateTaskChecklistItem` mutation requires an argument of type `CreateTaskChecklistItemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTaskChecklistItemVariables {
  checklistId: UUIDString;
  text: string;
  completed: boolean;
  completedAt?: TimestampString | null;
  completedById?: UUIDString | null;
  order: number;
}
```
### Return Type
Recall that executing the `CreateTaskChecklistItem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTaskChecklistItemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTaskChecklistItemData {
  taskChecklistItem_insert: TaskChecklistItem_Key;
}
```
### Using `CreateTaskChecklistItem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTaskChecklistItem, CreateTaskChecklistItemVariables } from '@strata/dataconnect-web';

// The `CreateTaskChecklistItem` mutation requires an argument of type `CreateTaskChecklistItemVariables`:
const createTaskChecklistItemVars: CreateTaskChecklistItemVariables = {
  checklistId: ..., 
  text: ..., 
  completed: ..., 
  completedAt: ..., // optional
  completedById: ..., // optional
  order: ..., 
};

// Call the `createTaskChecklistItem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTaskChecklistItem(createTaskChecklistItemVars);
// Variables can be defined inline as well.
const { data } = await createTaskChecklistItem({ checklistId: ..., text: ..., completed: ..., completedAt: ..., completedById: ..., order: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTaskChecklistItem(dataConnect, createTaskChecklistItemVars);

console.log(data.taskChecklistItem_insert);

// Or, you can use the `Promise` API.
createTaskChecklistItem(createTaskChecklistItemVars).then((response) => {
  const data = response.data;
  console.log(data.taskChecklistItem_insert);
});
```

### Using `CreateTaskChecklistItem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTaskChecklistItemRef, CreateTaskChecklistItemVariables } from '@strata/dataconnect-web';

// The `CreateTaskChecklistItem` mutation requires an argument of type `CreateTaskChecklistItemVariables`:
const createTaskChecklistItemVars: CreateTaskChecklistItemVariables = {
  checklistId: ..., 
  text: ..., 
  completed: ..., 
  completedAt: ..., // optional
  completedById: ..., // optional
  order: ..., 
};

// Call the `createTaskChecklistItemRef()` function to get a reference to the mutation.
const ref = createTaskChecklistItemRef(createTaskChecklistItemVars);
// Variables can be defined inline as well.
const ref = createTaskChecklistItemRef({ checklistId: ..., text: ..., completed: ..., completedAt: ..., completedById: ..., order: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTaskChecklistItemRef(dataConnect, createTaskChecklistItemVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.taskChecklistItem_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.taskChecklistItem_insert);
});
```

## UpdateTaskChecklistItem
You can execute the `UpdateTaskChecklistItem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTaskChecklistItem(vars: UpdateTaskChecklistItemVariables): MutationPromise<UpdateTaskChecklistItemData, UpdateTaskChecklistItemVariables>;

interface UpdateTaskChecklistItemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTaskChecklistItemVariables): MutationRef<UpdateTaskChecklistItemData, UpdateTaskChecklistItemVariables>;
}
export const updateTaskChecklistItemRef: UpdateTaskChecklistItemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTaskChecklistItem(dc: DataConnect, vars: UpdateTaskChecklistItemVariables): MutationPromise<UpdateTaskChecklistItemData, UpdateTaskChecklistItemVariables>;

interface UpdateTaskChecklistItemRef {
  ...
  (dc: DataConnect, vars: UpdateTaskChecklistItemVariables): MutationRef<UpdateTaskChecklistItemData, UpdateTaskChecklistItemVariables>;
}
export const updateTaskChecklistItemRef: UpdateTaskChecklistItemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTaskChecklistItemRef:
```typescript
const name = updateTaskChecklistItemRef.operationName;
console.log(name);
```

### Variables
The `UpdateTaskChecklistItem` mutation requires an argument of type `UpdateTaskChecklistItemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTaskChecklistItemVariables {
  id: UUIDString;
  text?: string | null;
  completed?: boolean | null;
  completedAt?: TimestampString | null;
  completedById?: UUIDString | null;
}
```
### Return Type
Recall that executing the `UpdateTaskChecklistItem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTaskChecklistItemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTaskChecklistItemData {
  taskChecklistItem_update?: TaskChecklistItem_Key | null;
}
```
### Using `UpdateTaskChecklistItem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTaskChecklistItem, UpdateTaskChecklistItemVariables } from '@strata/dataconnect-web';

// The `UpdateTaskChecklistItem` mutation requires an argument of type `UpdateTaskChecklistItemVariables`:
const updateTaskChecklistItemVars: UpdateTaskChecklistItemVariables = {
  id: ..., 
  text: ..., // optional
  completed: ..., // optional
  completedAt: ..., // optional
  completedById: ..., // optional
};

// Call the `updateTaskChecklistItem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTaskChecklistItem(updateTaskChecklistItemVars);
// Variables can be defined inline as well.
const { data } = await updateTaskChecklistItem({ id: ..., text: ..., completed: ..., completedAt: ..., completedById: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTaskChecklistItem(dataConnect, updateTaskChecklistItemVars);

console.log(data.taskChecklistItem_update);

// Or, you can use the `Promise` API.
updateTaskChecklistItem(updateTaskChecklistItemVars).then((response) => {
  const data = response.data;
  console.log(data.taskChecklistItem_update);
});
```

### Using `UpdateTaskChecklistItem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTaskChecklistItemRef, UpdateTaskChecklistItemVariables } from '@strata/dataconnect-web';

// The `UpdateTaskChecklistItem` mutation requires an argument of type `UpdateTaskChecklistItemVariables`:
const updateTaskChecklistItemVars: UpdateTaskChecklistItemVariables = {
  id: ..., 
  text: ..., // optional
  completed: ..., // optional
  completedAt: ..., // optional
  completedById: ..., // optional
};

// Call the `updateTaskChecklistItemRef()` function to get a reference to the mutation.
const ref = updateTaskChecklistItemRef(updateTaskChecklistItemVars);
// Variables can be defined inline as well.
const ref = updateTaskChecklistItemRef({ id: ..., text: ..., completed: ..., completedAt: ..., completedById: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTaskChecklistItemRef(dataConnect, updateTaskChecklistItemVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.taskChecklistItem_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.taskChecklistItem_update);
});
```

## DeleteTaskChecklistItem
You can execute the `DeleteTaskChecklistItem` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteTaskChecklistItem(vars: DeleteTaskChecklistItemVariables): MutationPromise<DeleteTaskChecklistItemData, DeleteTaskChecklistItemVariables>;

interface DeleteTaskChecklistItemRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTaskChecklistItemVariables): MutationRef<DeleteTaskChecklistItemData, DeleteTaskChecklistItemVariables>;
}
export const deleteTaskChecklistItemRef: DeleteTaskChecklistItemRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteTaskChecklistItem(dc: DataConnect, vars: DeleteTaskChecklistItemVariables): MutationPromise<DeleteTaskChecklistItemData, DeleteTaskChecklistItemVariables>;

interface DeleteTaskChecklistItemRef {
  ...
  (dc: DataConnect, vars: DeleteTaskChecklistItemVariables): MutationRef<DeleteTaskChecklistItemData, DeleteTaskChecklistItemVariables>;
}
export const deleteTaskChecklistItemRef: DeleteTaskChecklistItemRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteTaskChecklistItemRef:
```typescript
const name = deleteTaskChecklistItemRef.operationName;
console.log(name);
```

### Variables
The `DeleteTaskChecklistItem` mutation requires an argument of type `DeleteTaskChecklistItemVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteTaskChecklistItemVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteTaskChecklistItem` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteTaskChecklistItemData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteTaskChecklistItemData {
  taskChecklistItem_delete?: TaskChecklistItem_Key | null;
}
```
### Using `DeleteTaskChecklistItem`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteTaskChecklistItem, DeleteTaskChecklistItemVariables } from '@strata/dataconnect-web';

// The `DeleteTaskChecklistItem` mutation requires an argument of type `DeleteTaskChecklistItemVariables`:
const deleteTaskChecklistItemVars: DeleteTaskChecklistItemVariables = {
  id: ..., 
};

// Call the `deleteTaskChecklistItem()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteTaskChecklistItem(deleteTaskChecklistItemVars);
// Variables can be defined inline as well.
const { data } = await deleteTaskChecklistItem({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteTaskChecklistItem(dataConnect, deleteTaskChecklistItemVars);

console.log(data.taskChecklistItem_delete);

// Or, you can use the `Promise` API.
deleteTaskChecklistItem(deleteTaskChecklistItemVars).then((response) => {
  const data = response.data;
  console.log(data.taskChecklistItem_delete);
});
```

### Using `DeleteTaskChecklistItem`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteTaskChecklistItemRef, DeleteTaskChecklistItemVariables } from '@strata/dataconnect-web';

// The `DeleteTaskChecklistItem` mutation requires an argument of type `DeleteTaskChecklistItemVariables`:
const deleteTaskChecklistItemVars: DeleteTaskChecklistItemVariables = {
  id: ..., 
};

// Call the `deleteTaskChecklistItemRef()` function to get a reference to the mutation.
const ref = deleteTaskChecklistItemRef(deleteTaskChecklistItemVars);
// Variables can be defined inline as well.
const ref = deleteTaskChecklistItemRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteTaskChecklistItemRef(dataConnect, deleteTaskChecklistItemVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.taskChecklistItem_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.taskChecklistItem_delete);
});
```

## CreateTaskComment
You can execute the `CreateTaskComment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createTaskComment(vars: CreateTaskCommentVariables): MutationPromise<CreateTaskCommentData, CreateTaskCommentVariables>;

interface CreateTaskCommentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTaskCommentVariables): MutationRef<CreateTaskCommentData, CreateTaskCommentVariables>;
}
export const createTaskCommentRef: CreateTaskCommentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createTaskComment(dc: DataConnect, vars: CreateTaskCommentVariables): MutationPromise<CreateTaskCommentData, CreateTaskCommentVariables>;

interface CreateTaskCommentRef {
  ...
  (dc: DataConnect, vars: CreateTaskCommentVariables): MutationRef<CreateTaskCommentData, CreateTaskCommentVariables>;
}
export const createTaskCommentRef: CreateTaskCommentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createTaskCommentRef:
```typescript
const name = createTaskCommentRef.operationName;
console.log(name);
```

### Variables
The `CreateTaskComment` mutation requires an argument of type `CreateTaskCommentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateTaskCommentVariables {
  organizationId: UUIDString;
  projectId: UUIDString;
  taskId: UUIDString;
  authorId: UUIDString;
  parentId?: UUIDString | null;
  body: string;
  mentionUserIds?: UUIDString[] | null;
}
```
### Return Type
Recall that executing the `CreateTaskComment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateTaskCommentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateTaskCommentData {
  taskComment_insert: TaskComment_Key;
}
```
### Using `CreateTaskComment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createTaskComment, CreateTaskCommentVariables } from '@strata/dataconnect-web';

// The `CreateTaskComment` mutation requires an argument of type `CreateTaskCommentVariables`:
const createTaskCommentVars: CreateTaskCommentVariables = {
  organizationId: ..., 
  projectId: ..., 
  taskId: ..., 
  authorId: ..., 
  parentId: ..., // optional
  body: ..., 
  mentionUserIds: ..., // optional
};

// Call the `createTaskComment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createTaskComment(createTaskCommentVars);
// Variables can be defined inline as well.
const { data } = await createTaskComment({ organizationId: ..., projectId: ..., taskId: ..., authorId: ..., parentId: ..., body: ..., mentionUserIds: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createTaskComment(dataConnect, createTaskCommentVars);

console.log(data.taskComment_insert);

// Or, you can use the `Promise` API.
createTaskComment(createTaskCommentVars).then((response) => {
  const data = response.data;
  console.log(data.taskComment_insert);
});
```

### Using `CreateTaskComment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createTaskCommentRef, CreateTaskCommentVariables } from '@strata/dataconnect-web';

// The `CreateTaskComment` mutation requires an argument of type `CreateTaskCommentVariables`:
const createTaskCommentVars: CreateTaskCommentVariables = {
  organizationId: ..., 
  projectId: ..., 
  taskId: ..., 
  authorId: ..., 
  parentId: ..., // optional
  body: ..., 
  mentionUserIds: ..., // optional
};

// Call the `createTaskCommentRef()` function to get a reference to the mutation.
const ref = createTaskCommentRef(createTaskCommentVars);
// Variables can be defined inline as well.
const ref = createTaskCommentRef({ organizationId: ..., projectId: ..., taskId: ..., authorId: ..., parentId: ..., body: ..., mentionUserIds: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createTaskCommentRef(dataConnect, createTaskCommentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.taskComment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.taskComment_insert);
});
```

## UpdateTaskComment
You can execute the `UpdateTaskComment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
updateTaskComment(vars: UpdateTaskCommentVariables): MutationPromise<UpdateTaskCommentData, UpdateTaskCommentVariables>;

interface UpdateTaskCommentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTaskCommentVariables): MutationRef<UpdateTaskCommentData, UpdateTaskCommentVariables>;
}
export const updateTaskCommentRef: UpdateTaskCommentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
updateTaskComment(dc: DataConnect, vars: UpdateTaskCommentVariables): MutationPromise<UpdateTaskCommentData, UpdateTaskCommentVariables>;

interface UpdateTaskCommentRef {
  ...
  (dc: DataConnect, vars: UpdateTaskCommentVariables): MutationRef<UpdateTaskCommentData, UpdateTaskCommentVariables>;
}
export const updateTaskCommentRef: UpdateTaskCommentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the updateTaskCommentRef:
```typescript
const name = updateTaskCommentRef.operationName;
console.log(name);
```

### Variables
The `UpdateTaskComment` mutation requires an argument of type `UpdateTaskCommentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface UpdateTaskCommentVariables {
  id: UUIDString;
  body?: string | null;
  mentionUserIds?: UUIDString[] | null;
  editedAt?: TimestampString | null;
  deletedAt?: TimestampString | null;
}
```
### Return Type
Recall that executing the `UpdateTaskComment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `UpdateTaskCommentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface UpdateTaskCommentData {
  taskComment_update?: TaskComment_Key | null;
}
```
### Using `UpdateTaskComment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, updateTaskComment, UpdateTaskCommentVariables } from '@strata/dataconnect-web';

// The `UpdateTaskComment` mutation requires an argument of type `UpdateTaskCommentVariables`:
const updateTaskCommentVars: UpdateTaskCommentVariables = {
  id: ..., 
  body: ..., // optional
  mentionUserIds: ..., // optional
  editedAt: ..., // optional
  deletedAt: ..., // optional
};

// Call the `updateTaskComment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await updateTaskComment(updateTaskCommentVars);
// Variables can be defined inline as well.
const { data } = await updateTaskComment({ id: ..., body: ..., mentionUserIds: ..., editedAt: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await updateTaskComment(dataConnect, updateTaskCommentVars);

console.log(data.taskComment_update);

// Or, you can use the `Promise` API.
updateTaskComment(updateTaskCommentVars).then((response) => {
  const data = response.data;
  console.log(data.taskComment_update);
});
```

### Using `UpdateTaskComment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, updateTaskCommentRef, UpdateTaskCommentVariables } from '@strata/dataconnect-web';

// The `UpdateTaskComment` mutation requires an argument of type `UpdateTaskCommentVariables`:
const updateTaskCommentVars: UpdateTaskCommentVariables = {
  id: ..., 
  body: ..., // optional
  mentionUserIds: ..., // optional
  editedAt: ..., // optional
  deletedAt: ..., // optional
};

// Call the `updateTaskCommentRef()` function to get a reference to the mutation.
const ref = updateTaskCommentRef(updateTaskCommentVars);
// Variables can be defined inline as well.
const ref = updateTaskCommentRef({ id: ..., body: ..., mentionUserIds: ..., editedAt: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = updateTaskCommentRef(dataConnect, updateTaskCommentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.taskComment_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.taskComment_update);
});
```

## CreateAttachment
You can execute the `CreateAttachment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createAttachment(vars: CreateAttachmentVariables): MutationPromise<CreateAttachmentData, CreateAttachmentVariables>;

interface CreateAttachmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAttachmentVariables): MutationRef<CreateAttachmentData, CreateAttachmentVariables>;
}
export const createAttachmentRef: CreateAttachmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createAttachment(dc: DataConnect, vars: CreateAttachmentVariables): MutationPromise<CreateAttachmentData, CreateAttachmentVariables>;

interface CreateAttachmentRef {
  ...
  (dc: DataConnect, vars: CreateAttachmentVariables): MutationRef<CreateAttachmentData, CreateAttachmentVariables>;
}
export const createAttachmentRef: CreateAttachmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createAttachmentRef:
```typescript
const name = createAttachmentRef.operationName;
console.log(name);
```

### Variables
The `CreateAttachment` mutation requires an argument of type `CreateAttachmentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateAttachmentVariables {
  organizationId: UUIDString;
  projectId: UUIDString;
  taskId?: UUIDString | null;
  commentId?: UUIDString | null;
  uploadedById: UUIDString;
  originalName: string;
  mimeType: string;
  sizeBytes: number;
  storageProvider: AttachmentStorageProvider;
  storageKey: string;
  url?: string | null;
}
```
### Return Type
Recall that executing the `CreateAttachment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateAttachmentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateAttachmentData {
  attachment_insert: Attachment_Key;
}
```
### Using `CreateAttachment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createAttachment, CreateAttachmentVariables } from '@strata/dataconnect-web';

// The `CreateAttachment` mutation requires an argument of type `CreateAttachmentVariables`:
const createAttachmentVars: CreateAttachmentVariables = {
  organizationId: ..., 
  projectId: ..., 
  taskId: ..., // optional
  commentId: ..., // optional
  uploadedById: ..., 
  originalName: ..., 
  mimeType: ..., 
  sizeBytes: ..., 
  storageProvider: ..., 
  storageKey: ..., 
  url: ..., // optional
};

// Call the `createAttachment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createAttachment(createAttachmentVars);
// Variables can be defined inline as well.
const { data } = await createAttachment({ organizationId: ..., projectId: ..., taskId: ..., commentId: ..., uploadedById: ..., originalName: ..., mimeType: ..., sizeBytes: ..., storageProvider: ..., storageKey: ..., url: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createAttachment(dataConnect, createAttachmentVars);

console.log(data.attachment_insert);

// Or, you can use the `Promise` API.
createAttachment(createAttachmentVars).then((response) => {
  const data = response.data;
  console.log(data.attachment_insert);
});
```

### Using `CreateAttachment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createAttachmentRef, CreateAttachmentVariables } from '@strata/dataconnect-web';

// The `CreateAttachment` mutation requires an argument of type `CreateAttachmentVariables`:
const createAttachmentVars: CreateAttachmentVariables = {
  organizationId: ..., 
  projectId: ..., 
  taskId: ..., // optional
  commentId: ..., // optional
  uploadedById: ..., 
  originalName: ..., 
  mimeType: ..., 
  sizeBytes: ..., 
  storageProvider: ..., 
  storageKey: ..., 
  url: ..., // optional
};

// Call the `createAttachmentRef()` function to get a reference to the mutation.
const ref = createAttachmentRef(createAttachmentVars);
// Variables can be defined inline as well.
const ref = createAttachmentRef({ organizationId: ..., projectId: ..., taskId: ..., commentId: ..., uploadedById: ..., originalName: ..., mimeType: ..., sizeBytes: ..., storageProvider: ..., storageKey: ..., url: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createAttachmentRef(dataConnect, createAttachmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.attachment_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.attachment_insert);
});
```

## SoftDeleteAttachment
You can execute the `SoftDeleteAttachment` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
softDeleteAttachment(vars: SoftDeleteAttachmentVariables): MutationPromise<SoftDeleteAttachmentData, SoftDeleteAttachmentVariables>;

interface SoftDeleteAttachmentRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: SoftDeleteAttachmentVariables): MutationRef<SoftDeleteAttachmentData, SoftDeleteAttachmentVariables>;
}
export const softDeleteAttachmentRef: SoftDeleteAttachmentRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
softDeleteAttachment(dc: DataConnect, vars: SoftDeleteAttachmentVariables): MutationPromise<SoftDeleteAttachmentData, SoftDeleteAttachmentVariables>;

interface SoftDeleteAttachmentRef {
  ...
  (dc: DataConnect, vars: SoftDeleteAttachmentVariables): MutationRef<SoftDeleteAttachmentData, SoftDeleteAttachmentVariables>;
}
export const softDeleteAttachmentRef: SoftDeleteAttachmentRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the softDeleteAttachmentRef:
```typescript
const name = softDeleteAttachmentRef.operationName;
console.log(name);
```

### Variables
The `SoftDeleteAttachment` mutation requires an argument of type `SoftDeleteAttachmentVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface SoftDeleteAttachmentVariables {
  id: UUIDString;
  deletedAt: TimestampString;
}
```
### Return Type
Recall that executing the `SoftDeleteAttachment` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `SoftDeleteAttachmentData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface SoftDeleteAttachmentData {
  attachment_update?: Attachment_Key | null;
}
```
### Using `SoftDeleteAttachment`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, softDeleteAttachment, SoftDeleteAttachmentVariables } from '@strata/dataconnect-web';

// The `SoftDeleteAttachment` mutation requires an argument of type `SoftDeleteAttachmentVariables`:
const softDeleteAttachmentVars: SoftDeleteAttachmentVariables = {
  id: ..., 
  deletedAt: ..., 
};

// Call the `softDeleteAttachment()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await softDeleteAttachment(softDeleteAttachmentVars);
// Variables can be defined inline as well.
const { data } = await softDeleteAttachment({ id: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await softDeleteAttachment(dataConnect, softDeleteAttachmentVars);

console.log(data.attachment_update);

// Or, you can use the `Promise` API.
softDeleteAttachment(softDeleteAttachmentVars).then((response) => {
  const data = response.data;
  console.log(data.attachment_update);
});
```

### Using `SoftDeleteAttachment`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, softDeleteAttachmentRef, SoftDeleteAttachmentVariables } from '@strata/dataconnect-web';

// The `SoftDeleteAttachment` mutation requires an argument of type `SoftDeleteAttachmentVariables`:
const softDeleteAttachmentVars: SoftDeleteAttachmentVariables = {
  id: ..., 
  deletedAt: ..., 
};

// Call the `softDeleteAttachmentRef()` function to get a reference to the mutation.
const ref = softDeleteAttachmentRef(softDeleteAttachmentVars);
// Variables can be defined inline as well.
const ref = softDeleteAttachmentRef({ id: ..., deletedAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = softDeleteAttachmentRef(dataConnect, softDeleteAttachmentVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.attachment_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.attachment_update);
});
```

## CreateNotification
You can execute the `CreateNotification` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createNotification(vars: CreateNotificationVariables): MutationPromise<CreateNotificationData, CreateNotificationVariables>;

interface CreateNotificationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateNotificationVariables): MutationRef<CreateNotificationData, CreateNotificationVariables>;
}
export const createNotificationRef: CreateNotificationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createNotification(dc: DataConnect, vars: CreateNotificationVariables): MutationPromise<CreateNotificationData, CreateNotificationVariables>;

interface CreateNotificationRef {
  ...
  (dc: DataConnect, vars: CreateNotificationVariables): MutationRef<CreateNotificationData, CreateNotificationVariables>;
}
export const createNotificationRef: CreateNotificationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createNotificationRef:
```typescript
const name = createNotificationRef.operationName;
console.log(name);
```

### Variables
The `CreateNotification` mutation requires an argument of type `CreateNotificationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateNotificationVariables {
  organizationId: UUIDString;
  recipientId: UUIDString;
  actorId?: UUIDString | null;
  type: NotificationType;
  title: string;
  description: string;
  entityType: NotificationEntityType;
  entityId: string;
  actionUrl?: string | null;
}
```
### Return Type
Recall that executing the `CreateNotification` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateNotificationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateNotificationData {
  notification_insert: Notification_Key;
}
```
### Using `CreateNotification`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createNotification, CreateNotificationVariables } from '@strata/dataconnect-web';

// The `CreateNotification` mutation requires an argument of type `CreateNotificationVariables`:
const createNotificationVars: CreateNotificationVariables = {
  organizationId: ..., 
  recipientId: ..., 
  actorId: ..., // optional
  type: ..., 
  title: ..., 
  description: ..., 
  entityType: ..., 
  entityId: ..., 
  actionUrl: ..., // optional
};

// Call the `createNotification()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createNotification(createNotificationVars);
// Variables can be defined inline as well.
const { data } = await createNotification({ organizationId: ..., recipientId: ..., actorId: ..., type: ..., title: ..., description: ..., entityType: ..., entityId: ..., actionUrl: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createNotification(dataConnect, createNotificationVars);

console.log(data.notification_insert);

// Or, you can use the `Promise` API.
createNotification(createNotificationVars).then((response) => {
  const data = response.data;
  console.log(data.notification_insert);
});
```

### Using `CreateNotification`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createNotificationRef, CreateNotificationVariables } from '@strata/dataconnect-web';

// The `CreateNotification` mutation requires an argument of type `CreateNotificationVariables`:
const createNotificationVars: CreateNotificationVariables = {
  organizationId: ..., 
  recipientId: ..., 
  actorId: ..., // optional
  type: ..., 
  title: ..., 
  description: ..., 
  entityType: ..., 
  entityId: ..., 
  actionUrl: ..., // optional
};

// Call the `createNotificationRef()` function to get a reference to the mutation.
const ref = createNotificationRef(createNotificationVars);
// Variables can be defined inline as well.
const ref = createNotificationRef({ organizationId: ..., recipientId: ..., actorId: ..., type: ..., title: ..., description: ..., entityType: ..., entityId: ..., actionUrl: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createNotificationRef(dataConnect, createNotificationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.notification_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.notification_insert);
});
```

## MarkNotificationRead
You can execute the `MarkNotificationRead` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markNotificationRead(vars: MarkNotificationReadVariables): MutationPromise<MarkNotificationReadData, MarkNotificationReadVariables>;

interface MarkNotificationReadRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkNotificationReadVariables): MutationRef<MarkNotificationReadData, MarkNotificationReadVariables>;
}
export const markNotificationReadRef: MarkNotificationReadRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markNotificationRead(dc: DataConnect, vars: MarkNotificationReadVariables): MutationPromise<MarkNotificationReadData, MarkNotificationReadVariables>;

interface MarkNotificationReadRef {
  ...
  (dc: DataConnect, vars: MarkNotificationReadVariables): MutationRef<MarkNotificationReadData, MarkNotificationReadVariables>;
}
export const markNotificationReadRef: MarkNotificationReadRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markNotificationReadRef:
```typescript
const name = markNotificationReadRef.operationName;
console.log(name);
```

### Variables
The `MarkNotificationRead` mutation requires an argument of type `MarkNotificationReadVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkNotificationReadVariables {
  id: UUIDString;
  readAt: TimestampString;
}
```
### Return Type
Recall that executing the `MarkNotificationRead` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkNotificationReadData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkNotificationReadData {
  notification_update?: Notification_Key | null;
}
```
### Using `MarkNotificationRead`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markNotificationRead, MarkNotificationReadVariables } from '@strata/dataconnect-web';

// The `MarkNotificationRead` mutation requires an argument of type `MarkNotificationReadVariables`:
const markNotificationReadVars: MarkNotificationReadVariables = {
  id: ..., 
  readAt: ..., 
};

// Call the `markNotificationRead()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markNotificationRead(markNotificationReadVars);
// Variables can be defined inline as well.
const { data } = await markNotificationRead({ id: ..., readAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markNotificationRead(dataConnect, markNotificationReadVars);

console.log(data.notification_update);

// Or, you can use the `Promise` API.
markNotificationRead(markNotificationReadVars).then((response) => {
  const data = response.data;
  console.log(data.notification_update);
});
```

### Using `MarkNotificationRead`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markNotificationReadRef, MarkNotificationReadVariables } from '@strata/dataconnect-web';

// The `MarkNotificationRead` mutation requires an argument of type `MarkNotificationReadVariables`:
const markNotificationReadVars: MarkNotificationReadVariables = {
  id: ..., 
  readAt: ..., 
};

// Call the `markNotificationReadRef()` function to get a reference to the mutation.
const ref = markNotificationReadRef(markNotificationReadVars);
// Variables can be defined inline as well.
const ref = markNotificationReadRef({ id: ..., readAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markNotificationReadRef(dataConnect, markNotificationReadVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.notification_update);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.notification_update);
});
```

## MarkAllNotificationsRead
You can execute the `MarkAllNotificationsRead` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
markAllNotificationsRead(vars: MarkAllNotificationsReadVariables): MutationPromise<MarkAllNotificationsReadData, MarkAllNotificationsReadVariables>;

interface MarkAllNotificationsReadRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: MarkAllNotificationsReadVariables): MutationRef<MarkAllNotificationsReadData, MarkAllNotificationsReadVariables>;
}
export const markAllNotificationsReadRef: MarkAllNotificationsReadRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
markAllNotificationsRead(dc: DataConnect, vars: MarkAllNotificationsReadVariables): MutationPromise<MarkAllNotificationsReadData, MarkAllNotificationsReadVariables>;

interface MarkAllNotificationsReadRef {
  ...
  (dc: DataConnect, vars: MarkAllNotificationsReadVariables): MutationRef<MarkAllNotificationsReadData, MarkAllNotificationsReadVariables>;
}
export const markAllNotificationsReadRef: MarkAllNotificationsReadRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the markAllNotificationsReadRef:
```typescript
const name = markAllNotificationsReadRef.operationName;
console.log(name);
```

### Variables
The `MarkAllNotificationsRead` mutation requires an argument of type `MarkAllNotificationsReadVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface MarkAllNotificationsReadVariables {
  organizationId: UUIDString;
  recipientId: UUIDString;
  readAt: TimestampString;
}
```
### Return Type
Recall that executing the `MarkAllNotificationsRead` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `MarkAllNotificationsReadData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface MarkAllNotificationsReadData {
  notification_updateMany: number;
}
```
### Using `MarkAllNotificationsRead`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, markAllNotificationsRead, MarkAllNotificationsReadVariables } from '@strata/dataconnect-web';

// The `MarkAllNotificationsRead` mutation requires an argument of type `MarkAllNotificationsReadVariables`:
const markAllNotificationsReadVars: MarkAllNotificationsReadVariables = {
  organizationId: ..., 
  recipientId: ..., 
  readAt: ..., 
};

// Call the `markAllNotificationsRead()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await markAllNotificationsRead(markAllNotificationsReadVars);
// Variables can be defined inline as well.
const { data } = await markAllNotificationsRead({ organizationId: ..., recipientId: ..., readAt: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await markAllNotificationsRead(dataConnect, markAllNotificationsReadVars);

console.log(data.notification_updateMany);

// Or, you can use the `Promise` API.
markAllNotificationsRead(markAllNotificationsReadVars).then((response) => {
  const data = response.data;
  console.log(data.notification_updateMany);
});
```

### Using `MarkAllNotificationsRead`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, markAllNotificationsReadRef, MarkAllNotificationsReadVariables } from '@strata/dataconnect-web';

// The `MarkAllNotificationsRead` mutation requires an argument of type `MarkAllNotificationsReadVariables`:
const markAllNotificationsReadVars: MarkAllNotificationsReadVariables = {
  organizationId: ..., 
  recipientId: ..., 
  readAt: ..., 
};

// Call the `markAllNotificationsReadRef()` function to get a reference to the mutation.
const ref = markAllNotificationsReadRef(markAllNotificationsReadVars);
// Variables can be defined inline as well.
const ref = markAllNotificationsReadRef({ organizationId: ..., recipientId: ..., readAt: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = markAllNotificationsReadRef(dataConnect, markAllNotificationsReadVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.notification_updateMany);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.notification_updateMany);
});
```

## DeleteNotification
You can execute the `DeleteNotification` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
deleteNotification(vars: DeleteNotificationVariables): MutationPromise<DeleteNotificationData, DeleteNotificationVariables>;

interface DeleteNotificationRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteNotificationVariables): MutationRef<DeleteNotificationData, DeleteNotificationVariables>;
}
export const deleteNotificationRef: DeleteNotificationRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
deleteNotification(dc: DataConnect, vars: DeleteNotificationVariables): MutationPromise<DeleteNotificationData, DeleteNotificationVariables>;

interface DeleteNotificationRef {
  ...
  (dc: DataConnect, vars: DeleteNotificationVariables): MutationRef<DeleteNotificationData, DeleteNotificationVariables>;
}
export const deleteNotificationRef: DeleteNotificationRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the deleteNotificationRef:
```typescript
const name = deleteNotificationRef.operationName;
console.log(name);
```

### Variables
The `DeleteNotification` mutation requires an argument of type `DeleteNotificationVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface DeleteNotificationVariables {
  id: UUIDString;
}
```
### Return Type
Recall that executing the `DeleteNotification` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `DeleteNotificationData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface DeleteNotificationData {
  notification_delete?: Notification_Key | null;
}
```
### Using `DeleteNotification`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, deleteNotification, DeleteNotificationVariables } from '@strata/dataconnect-web';

// The `DeleteNotification` mutation requires an argument of type `DeleteNotificationVariables`:
const deleteNotificationVars: DeleteNotificationVariables = {
  id: ..., 
};

// Call the `deleteNotification()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await deleteNotification(deleteNotificationVars);
// Variables can be defined inline as well.
const { data } = await deleteNotification({ id: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await deleteNotification(dataConnect, deleteNotificationVars);

console.log(data.notification_delete);

// Or, you can use the `Promise` API.
deleteNotification(deleteNotificationVars).then((response) => {
  const data = response.data;
  console.log(data.notification_delete);
});
```

### Using `DeleteNotification`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, deleteNotificationRef, DeleteNotificationVariables } from '@strata/dataconnect-web';

// The `DeleteNotification` mutation requires an argument of type `DeleteNotificationVariables`:
const deleteNotificationVars: DeleteNotificationVariables = {
  id: ..., 
};

// Call the `deleteNotificationRef()` function to get a reference to the mutation.
const ref = deleteNotificationRef(deleteNotificationVars);
// Variables can be defined inline as well.
const ref = deleteNotificationRef({ id: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = deleteNotificationRef(dataConnect, deleteNotificationVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.notification_delete);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.notification_delete);
});
```

## CreateActivityLog
You can execute the `CreateActivityLog` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createActivityLog(vars: CreateActivityLogVariables): MutationPromise<CreateActivityLogData, CreateActivityLogVariables>;

interface CreateActivityLogRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateActivityLogVariables): MutationRef<CreateActivityLogData, CreateActivityLogVariables>;
}
export const createActivityLogRef: CreateActivityLogRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createActivityLog(dc: DataConnect, vars: CreateActivityLogVariables): MutationPromise<CreateActivityLogData, CreateActivityLogVariables>;

interface CreateActivityLogRef {
  ...
  (dc: DataConnect, vars: CreateActivityLogVariables): MutationRef<CreateActivityLogData, CreateActivityLogVariables>;
}
export const createActivityLogRef: CreateActivityLogRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createActivityLogRef:
```typescript
const name = createActivityLogRef.operationName;
console.log(name);
```

### Variables
The `CreateActivityLog` mutation requires an argument of type `CreateActivityLogVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateActivityLogVariables {
  organizationId: UUIDString;
  projectId?: UUIDString | null;
  taskId?: UUIDString | null;
  teamId?: UUIDString | null;
  actorId?: UUIDString | null;
  actionType: string;
  entityType: string;
  entityId: string;
  previousValue?: unknown | null;
  newValue?: unknown | null;
  metadata?: unknown | null;
}
```
### Return Type
Recall that executing the `CreateActivityLog` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateActivityLogData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateActivityLogData {
  activityLog_insert: ActivityLog_Key;
}
```
### Using `CreateActivityLog`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createActivityLog, CreateActivityLogVariables } from '@strata/dataconnect-web';

// The `CreateActivityLog` mutation requires an argument of type `CreateActivityLogVariables`:
const createActivityLogVars: CreateActivityLogVariables = {
  organizationId: ..., 
  projectId: ..., // optional
  taskId: ..., // optional
  teamId: ..., // optional
  actorId: ..., // optional
  actionType: ..., 
  entityType: ..., 
  entityId: ..., 
  previousValue: ..., // optional
  newValue: ..., // optional
  metadata: ..., // optional
};

// Call the `createActivityLog()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createActivityLog(createActivityLogVars);
// Variables can be defined inline as well.
const { data } = await createActivityLog({ organizationId: ..., projectId: ..., taskId: ..., teamId: ..., actorId: ..., actionType: ..., entityType: ..., entityId: ..., previousValue: ..., newValue: ..., metadata: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createActivityLog(dataConnect, createActivityLogVars);

console.log(data.activityLog_insert);

// Or, you can use the `Promise` API.
createActivityLog(createActivityLogVars).then((response) => {
  const data = response.data;
  console.log(data.activityLog_insert);
});
```

### Using `CreateActivityLog`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createActivityLogRef, CreateActivityLogVariables } from '@strata/dataconnect-web';

// The `CreateActivityLog` mutation requires an argument of type `CreateActivityLogVariables`:
const createActivityLogVars: CreateActivityLogVariables = {
  organizationId: ..., 
  projectId: ..., // optional
  taskId: ..., // optional
  teamId: ..., // optional
  actorId: ..., // optional
  actionType: ..., 
  entityType: ..., 
  entityId: ..., 
  previousValue: ..., // optional
  newValue: ..., // optional
  metadata: ..., // optional
};

// Call the `createActivityLogRef()` function to get a reference to the mutation.
const ref = createActivityLogRef(createActivityLogVars);
// Variables can be defined inline as well.
const ref = createActivityLogRef({ organizationId: ..., projectId: ..., taskId: ..., teamId: ..., actorId: ..., actionType: ..., entityType: ..., entityId: ..., previousValue: ..., newValue: ..., metadata: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createActivityLogRef(dataConnect, createActivityLogVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.activityLog_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.activityLog_insert);
});
```

