# Account

Edit account details, reset password, change username or email. Perform all of the secure actions that an admin can't perform on an account. `Vuex Store - "user/CurrentUser"`

## Methods

<!-- @vuese:Account:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|stopPendingEdit|When a user clicks NO in any dialog box, sets the pendingUserEdit variable back to the original user and removes the edit dialog box|-|
|updateUser|Saves any changes to the user on the backend. Displays a snackbar before logging the user out.|-|
|updateUsername|Saves any changes to the username on the backend. Displays a snackbar before logging the user out, showing the new username.|-|
|updatePassword|Saves any changes to the password on the backend. Displays a snackbar before logging the user out.|-|

<!-- @vuese:Account:methods:end -->


## Computed

<!-- @vuese:Account:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|usernameErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|passwordErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|confirmPasswordErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|

<!-- @vuese:Account:computed:end -->


## Data

<!-- @vuese:Account:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|pendingUserEdit|`Object`|Defaults to blank object for user update, Replaced with user to be edited when edit icon is clicked|-|
|editDialog|`Boolean`|show the edit dialog|false|
|editSnackbar|`Boolean`|show the edit snackbar|false|
|passwordDialog|`Boolean`|show the password reset dialog|false|
|passwordSnackbar|`Boolean`|show the password reset snackbar|false|
|usernameDialog|`Boolean`|show the username change dialog|false|
|usernameSnackbar|`Boolean`|show the username change snackbar|false|
|showPassword|`Boolean`|show the password|false|

<!-- @vuese:Account:data:end -->


