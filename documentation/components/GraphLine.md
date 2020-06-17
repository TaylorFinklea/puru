# GraphLine

Line Graph for displaying Lsi. Takes in the lsi object and uses it's values to display the graph.

## Props

<!-- @vuese:GraphLine:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|lsi|Lsi object from a reading|`Object`|`true`|-|

<!-- @vuese:GraphLine:props:end -->


## Computed

<!-- @vuese:GraphLine:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|theme|`String`|Used to set the Apex Charts theme to either dark or light. Gets its value from Vuetify|No|
|lsiSeries|`Object`|Used by Apex Charts to display the series. Returns an object with the series data.|No|

<!-- @vuese:GraphLine:computed:end -->


