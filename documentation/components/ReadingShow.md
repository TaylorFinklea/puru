# ReadingShow

Shows the selected reading, with all of it's values. Buttons for editing, deleting or viewing report. `Vuex Store - None`

## Props

<!-- @vuese:ReadingShow:props:start -->
|Name|Description|Type|Required|Default|
|---|---|---|---|---|
|reading|Reading to show.|`Object`|`true`|-|

<!-- @vuese:ReadingShow:props:end -->


## Methods

<!-- @vuese:ReadingShow:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|deleteReading|Delete the current reading from the backend, then go to home screen.|-|

<!-- @vuese:ReadingShow:methods:end -->


## Computed

<!-- @vuese:ReadingShow:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|formattedDate|-|Returns date in human readable|No|

<!-- @vuese:ReadingShow:computed:end -->


## Data

<!-- @vuese:ReadingShow:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|confirmDelete|`Boolean`|Dialog box to confirm deletion of reading|false|

<!-- @vuese:ReadingShow:data:end -->


