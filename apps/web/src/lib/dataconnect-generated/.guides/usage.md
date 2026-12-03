# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.





## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createUser, updateUser, createRefreshToken, revokeRefreshToken, revokeRefreshTokenIfActive, revokeRefreshTokenFamily, revokeRefreshTokenByHash, revokeAllUserRefreshTokens, revokeOtherUserRefreshTokens, createOrganization } from '@strata/dataconnect-web';


// Operation CreateUser:  For variables, look at type CreateUserVars in ../index.d.ts
const { data } = await CreateUser(dataConnect, createUserVars);

// Operation UpdateUser:  For variables, look at type UpdateUserVars in ../index.d.ts
const { data } = await UpdateUser(dataConnect, updateUserVars);

// Operation CreateRefreshToken:  For variables, look at type CreateRefreshTokenVars in ../index.d.ts
const { data } = await CreateRefreshToken(dataConnect, createRefreshTokenVars);

// Operation RevokeRefreshToken:  For variables, look at type RevokeRefreshTokenVars in ../index.d.ts
const { data } = await RevokeRefreshToken(dataConnect, revokeRefreshTokenVars);

// Operation RevokeRefreshTokenIfActive:  For variables, look at type RevokeRefreshTokenIfActiveVars in ../index.d.ts
const { data } = await RevokeRefreshTokenIfActive(dataConnect, revokeRefreshTokenIfActiveVars);

// Operation RevokeRefreshTokenFamily:  For variables, look at type RevokeRefreshTokenFamilyVars in ../index.d.ts
const { data } = await RevokeRefreshTokenFamily(dataConnect, revokeRefreshTokenFamilyVars);

// Operation RevokeRefreshTokenByHash:  For variables, look at type RevokeRefreshTokenByHashVars in ../index.d.ts
const { data } = await RevokeRefreshTokenByHash(dataConnect, revokeRefreshTokenByHashVars);

// Operation RevokeAllUserRefreshTokens:  For variables, look at type RevokeAllUserRefreshTokensVars in ../index.d.ts
const { data } = await RevokeAllUserRefreshTokens(dataConnect, revokeAllUserRefreshTokensVars);

// Operation RevokeOtherUserRefreshTokens:  For variables, look at type RevokeOtherUserRefreshTokensVars in ../index.d.ts
const { data } = await RevokeOtherUserRefreshTokens(dataConnect, revokeOtherUserRefreshTokensVars);

// Operation CreateOrganization:  For variables, look at type CreateOrganizationVars in ../index.d.ts
const { data } = await CreateOrganization(dataConnect, createOrganizationVars);


```