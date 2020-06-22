# ManualCalculator

A manual calculator that mirrors the functionality of the Report for a reading. This does not create a reading and will not be saved to the backend. Shows the same information as the ReadingReport, while being able to enter the reading and pool information manually. `Vuex Store - None`

## Methods

<!-- @vuese:ManualCalculator:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|resetValidation|Reset validation for vuelidate, then touch everything.|-|

<!-- @vuese:ManualCalculator:methods:end -->


## Computed

<!-- @vuese:ManualCalculator:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|recordedChemicals|`Object`|Returns only the chemicals that were marked as recorded.|No|
|formattedDate|`String`|Returns the date formatted to human readable|No|
|lsiValue|``Number / Null``|Returns the lsi value, if all required chemicals have been entered. Otherwise returns null|No|
|gallonErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|temperatureErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|phErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|cyanuricErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|alkalinityErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|calciumHardnessErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|
|tdsErrors|`Array`|Returns an array of errors, if there are errors caught by Vuelidate otherwise, returns an empty array.|No|

<!-- @vuese:ManualCalculator:computed:end -->


## MixIns

<!-- @vuese:ManualCalculator:mixIns:start -->
|MixIn|
|---|
|lsi|

<!-- @vuese:ManualCalculator:mixIns:end -->


