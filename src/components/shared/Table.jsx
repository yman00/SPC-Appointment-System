import * as React from 'react';
import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';

export default function Table(props) {
  return (
      <DataGrid
      sx={{
        width: '100%'
      }}
        rows={props.rows}
        columns={props.columns}
        pageSizeOptions={[5]}
        scrollbarSize={false}
        // showCellVerticalBorder
        // checkboxSelection
        onRowDoubleClick ={props.doubleClicked}
      />
  );
}