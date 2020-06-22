# RegisterUser

Register a new user. Validation with vuelidate, then sent to the backend. Logs in the user after registration `Vuex Store - None`

## Methods

<!-- @vuese:RegisterUser:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|registerUser|Register new user to the backend if there are no validation errors. Then send the user to the home screen.|-|

<!-- @vuese:RegisterUser:methods:end -->


## Computed

<!-- @vuese:RegisterUser:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|usernameErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|passwordErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|confirmPasswordErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|

<!-- @vuese:RegisterUser:computed:end -->


## Data

<!-- @vuese:RegisterUser:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|showPassword|`Boolean`|Show the password|false|
|username|`String`|Vmodel for username|-|
|password|`String`|Vmodel for password|-|
|confirmPassword|`String`|Vmodel for confirm password|-|

<!-- @vuese:RegisterUser:data:end -->


