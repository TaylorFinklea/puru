# Dashboard

Renders a dashboard of graphs to display trends of chemicals, lsi and temperature `Vuex Store - pool/poolHistory, pool/totalHistory, pool/chemicalConstants, pool/currentPool `

## Methods

<!-- @vuese:Dashboard:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|setPerPage|Sets the local storage dashPerPage to match what the user selects, then fetches the pool history with the new value for perPage|-|
|getTemperatureHistory|For every temperature in the pool history, creates a series to be used to make the chart series. Returns an Object of temperature history.|-|
|getLsiHistory|For every lsi in the pool history, creates a series to be used to make the chart series. Returns an Object of lsi history.|-|
|getChemicalHistory|For the passed in chemical, creates a series from pool history Returns an Object of chemical history.|Chemical `(String)` - Name of the chemical|

<!-- @vuese:Dashboard:methods:end -->


## Computed

<!-- @vuese:Dashboard:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|perPageItems|`Array`|Generate the numbers that a user can select for number of results. Returns an Array of numbers|No|
|chemicalHistory|`Object`|Using getChemicalHistory, creates a series for each chemical to be used to make the chart series. If there are no recorded entries, the chemical will not be added to the chemicalHistory. Returns an Object of chemicals and their history.|No|
|temperatureHistory|`Object`|uses getTemperatureHistory to generate an Object of temperature history. Returns an Object of temperature history.|No|
|lsiHistory|`Object`|uses getLsiHistory to generate an Object of lsi history. Returns an Object of lsi history.|No|

<!-- @vuese:Dashboard:computed:end -->


## Data

<!-- @vuese:Dashboard:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|perPage|`Number`|The number of results to retreive and display in the graphs|10|

<!-- @vuese:Dashboard:data:end -->


