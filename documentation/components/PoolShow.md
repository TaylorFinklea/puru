# PoolShow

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


