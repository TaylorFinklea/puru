# PoolShow

Shows all pools assigned to the current user, with the option to edit, delete or create pools. Select the Current Pool from list of available pools. `Vuex Store - pool/pools, pool/poolHistory, pool/currentPool `

## Methods

<!-- @vuese:PoolShow:methods:start -->
|Method|Description|Parameters|
|---|---|---|
|pendingDelete|When a user clicks on button to delete a pool, sets the pendingPoolDelete variable and shows the confirmDelete dialog box.|Pool (`Object`) - pool pending deletion|
|stopPendingDelete|When a user clicks NO in the confirmDelete dialog box, sets the pendingPoolDelete variable to a blank pool object and removes the confirmDelete dialog box|-|
|deletePool|Deletes a pool from the backend. Fetches the pool history for the selected pool and returns an error if there are readings associated with that pool. Otherwise, it requests to delete the pool from the backend.|ObjectId (`String`) - the object ID of the pool to be deleted|
|updateCurrentPool|Updates the current pool to the newly selected pool.|-|

<!-- @vuese:PoolShow:methods:end -->


## Data

<!-- @vuese:PoolShow:data:start -->
|Name|Type|Description|Default|
|---|---|---|---|
|confirmDelete|`Boolean`|When true, the pool will be deleted from the backend|false|
|pendingPoolDelete|`Object`|Defaults to blank object for pool deletion, Replaced with pool to be deleted when delete icon is clicked|-|
|poolId|`Null`|ID of the selected current pool|-|
|deleteError|`String`|Error message when user tries to delete a pool with associated readings|This pool has readings associated with it, delete or move readings to another pool|
|deleteSnackbar|`Boolean`|Show the Delete Snackbar|false|

<!-- @vuese:PoolShow:data:end -->


