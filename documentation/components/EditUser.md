# EditUser

Displays settings for manager a user. Allows the user to be made an admin, disabled and edit basic information. Cannot perform sensitive actions such as password resets, username or email changes. `Vuex Store - "user/currentUser"`

## Props

<!-- @vuese:EditUser:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|user|-|`Object`|`true`|-|

<!-- @vuese:EditUser:props:end -->


## Methods

<!-- @vuese:EditUser:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|toggleAdmin|When a user clicks on button to make admin toggles the admin and saves to backend|User (`Object`) - user to toggle admin privileges|
|toggleDisabled|When a user clicks on button to disable user toggles the disabled state and saves to backend|User (`Object`) - user to toggle disabled state|
|stopPendingEdit|When a user clicks NO in any dialog box, sets the pendingUserEdit variable back to the original user and removes the edit dialog box|-|
|updateUser|Saves any changes to the user on the backend.|-|

<!-- @vuese:EditUser:methods:end -->


## Data

<!-- @vuese:EditUser:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|pendingUserEdit|`Object`|Defaults to blank object for user update, Replaced with user to be edited when edit icon is clicked|-|
|editDialog|`Boolean`|Show the edit dialog box|false|
|adminDialog|`Boolean`|Show the admin dialog box|false|
|disableDialog|`Boolean`|Show the disable dialog box|false|

<!-- @vuese:EditUser:data:end -->


