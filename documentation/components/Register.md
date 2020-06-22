# Register

Register a new user. Validation with vuelidate, then sent to the backend. Logs in the user after registration `Vuex Store - None`

## Methods

<!-- @vuese:Register:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|registerUser|Register new user to the backend if there are no validation errors. Then send the user to the home screen.|-|

<!-- @vuese:Register:methods:end -->


## Computed

<!-- @vuese:Register:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|usernameErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|passwordErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|confirmPasswordErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|

<!-- @vuese:Register:computed:end -->


## Data

<!-- @vuese:Register:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|showPassword|`Boolean`|Show the password|false|
|username|`String`|Vmodel for username|-|
|password|`String`|Vmodel for password|-|
|confirmPassword|`String`|Vmodel for confirm password|-|

<!-- @vuese:Register:data:end -->


