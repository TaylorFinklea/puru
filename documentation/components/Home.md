# Home

Default page, shows the latest reading results for the current pool. `Vuex Store - pool/getLatestReading`

## Props

<!-- @vuese:Home:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|lastPoolReading|The last reading for the current pool.|`Object`|`true`|-|

<!-- @vuese:Home:props:end -->


## Computed

<!-- @vuese:Home:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|formattedDate|`String`|Returns the date formatted to human readable|No|
|currentUser|`Object`|Returns the user object of the logged in user.|No|

<!-- @vuese:Home:computed:end -->


