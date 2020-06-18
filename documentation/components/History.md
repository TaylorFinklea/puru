# History

Displays a table of reading history for the current pool. When a row is selected, ReadingShow is opened for that entry. `Vuex Store - pool/poolHistory, pool/totalHistory, pool/chemicalConstants, pool/currentPool `

## Methods

<!-- @vuese:History:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|setPerPage|Sets the local storage histPerPage to match what the user selects, then fetches the pool history with the new value for perPage|-|
|setPage|Sets the local storage histPage to match what the user selects, then fetches the pool history with the new value for page|-|
|clickReading|When a user clicks on a row, they are redirected to the Reading Show page for that reading|-|
|getColor|Returns the color for the LSI chit. The first value up to 'green darken-1' is for various corosive levels Green darken-1 is perfectly balanced 'green darken-1' to the last is for various levels of balanced then scale forming. Bascially, deep orange is most corosive, and deep purple is most scale forming.|Value `(Number)` - the lsi value|
|getChemicalColor|Returns the color to be used for chemical chit|-|

<!-- @vuese:History:methods:end -->


## Computed

<!-- @vuese:History:computed:start -->
|Computed|Type|Description|From Store|
|---|---|---|---|
|pages|-|Returns the total number of pages, rounded up|No|
|perPageItems|`Array`|Generate the numbers that a user can select for number of results. Returns an Array of numbers|No|

<!-- @vuese:History:computed:end -->


## Data

<!-- @vuese:History:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|headers|`Array`|Headers to display in the table. For larger screens.|[]|
|smallHeaders|`Array`|Headers to display in the table. For smaller screens.|[]|
|perPage|`Number`|How many results to display per page|5|
|page|`Number`|The current page|1|
|gradients|`Array`|Colors used for LSI chit|[deep-orange darken-1,orange darken-1,amber darken-1,yellow darken-1,lime darken-1,light-green darken-1,green darken-1,teal darken-1,cyan darken-1,light-blue darken-1,blue darken-1,indigo darken-1,deep-purple darken-1]|

<!-- @vuese:History:data:end -->


