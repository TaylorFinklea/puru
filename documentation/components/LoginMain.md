# LoginMain

import { mapActions } from "vuex" import { required } from "vuelidate/lib/validators" Main login screen.

## Methods

<!-- @vuese:LoginMain:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|loginUser|Attempts to log in the user with the provided username and password. Catches any errors from Parse and displays it to the user. Only continues to home screen if there aren't any errors.|-|

<!-- @vuese:LoginMain:methods:end -->


## Data

<!-- @vuese:LoginMain:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|showPassword|`Boolean`|Switch for showing password|false|
|username|`String`|Model for username|-|
|password|`String`|Model for password|-|
|hasError|`Boolean`|Switch for whether or not there is an error. If so, shows the error in the vcard|false|
|loginError|`String`|Model for the error message|-|

<!-- @vuese:LoginMain:data:end -->


