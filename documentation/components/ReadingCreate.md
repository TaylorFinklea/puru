# ReadingCreate

Create a new Pool. Upon submit, pool object is saved to the backend and assigned to the current user. `Vuex Store - pool/lastPoolReading, pool/lsiConstants, pool/pools, pool/poolHistory, pool/getEmptyReadingObject`

## Props

<!-- @vuese:ReadingCreate:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|editMode|Set's whether the form is in edit mode or new mode.|`Boolean`|`false`|-|

<!-- @vuese:ReadingCreate:props:end -->


## Methods

<!-- @vuese:ReadingCreate:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|updateCurrentPool|Updates the current pool to the newly selected pool.|-|
|resetValidation|Reset validation for Vuex|-|
|createReading|Create a new reading if no validation errors. Builds the reading object and then calculates LSI if enabled. Saves the reading object to the backend and then forwards to home screen.|-|
|saveReading|Saves the edited reading if no validation errors. Builds the reading object and then calculates LSI if enabled. Saves the reading object to the backend and then forwards to home screen.|-|
|save|Save the date from the date picker|-|
|createFreshReadingObject|Creates a blank reading object and sets default values|-|

<!-- @vuese:ReadingCreate:methods:end -->


## Computed

<!-- @vuese:ReadingCreate:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|currentDate|-|Returns current date, formated|No|
|recordedChemicals|-|Returns all chemicals that have been recorded|No|
|dateErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|temperatureErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|phErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|cyanuricErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|alkalinityErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|calciumHardnessErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|tdsErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|

<!-- @vuese:ReadingCreate:computed:end -->


## MixIns

<!-- @vuese:ReadingCreate:mixIns:start -->
|MixIn|
|---|
|lsi|

<!-- @vuese:ReadingCreate:mixIns:end -->


## Data

<!-- @vuese:ReadingCreate:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|reading|`Object`|Reading object for the forms|-|
|menu|`Boolean`|Date picker menu|false|
|chemicals|`Object`|Vmodel for storing chemical values|-|
|phReagent|`Null`|Vmodel for pH Reagent|-|
|calculateLsi|`Boolean`|Whether or not to calculate LSI|true|
|poolId|`Null`|Pool id of the selected pool|-|

<!-- @vuese:ReadingCreate:data:end -->


