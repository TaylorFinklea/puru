# Dashboard

Renders a dashboard of graphs to display trends of chemicals, lsi and temperature `Vuex Store - pool/poolHistory, pool/totalHistory, pool/chemicalConstants, pool/currentPool `

## Computed

<!-- @vuese:Dashboard:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|perPageItems|`Array`|Generate the numbers that a user can select for number of results. Returns an Array of numbers|No|
|chemicalHistory|`Object`|For every chemical in the pool history, creates a series to be used to make the chart series. If there are no recorded entries, the chemical will not be added to the chemicalHistory. Returns an object of chemicals and their history.|No|

<!-- @vuese:Dashboard:computed:end -->


## Data

<!-- @vuese:Dashboard:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|perPage|`Number`|The number of results to retreive and display in the graphs|10|

<!-- @vuese:Dashboard:data:end -->


