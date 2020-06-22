# GraphLineChemical

Line Graph for displaying Chemicals dynamically. Takes in the chemical and uses it's values to display the graph. `Vuex Store - none`

## Props

<!-- @vuese:GraphLineChemical:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|chemical|A single chemical from a reading|`Object`|`true`|-|

<!-- @vuese:GraphLineChemical:props:end -->


## Computed

<!-- @vuese:GraphLineChemical:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|theme|`String`|Used to set the Apex Charts theme to either dark or light. Gets its value from Vuetify|No|
|chemicalSeries|`Object`|Used by Apex Charts to display the series. Returns an object with the series data.|No|
|chemicalOptions|`Object`|Options used by Apex Charts. Returns object with settings for chart.|No|

<!-- @vuese:GraphLineChemical:computed:end -->


