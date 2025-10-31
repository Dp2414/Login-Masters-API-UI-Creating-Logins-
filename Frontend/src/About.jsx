import React from 'react'
import Header from './Header'
import Sidebar from './Sidebar'


import { DataGrid } from "@mui/x-data-grid";
import Paper from "@mui/material/Paper";

const columns= [
  { field: "id", headerName: "ID", width: 70 },
  { field: "firstName", headerName: "First name", width: 130 },
  { field: "lastName", headerName: "Last name", width: 130 },
  {
    field: "age",
    headerName: "Age",
    type: "number",
    width: 90,
  },
  {
    field: "fullName",
    headerName: "Full name",
    description: "This column has a value getter and is not sortable.",
    sortable: false,
    flex:1,
    width: 160,
    valueGetter: (value, row) => `${row.firstName || ""} ${row.lastName || ""}`,
  },
];

const rows = [
  { id: 1, lastName: "Snow", firstName: "Jon", age: 35 },
  { id: 2, lastName: "Lannister", firstName: "Cersei", age: 42 },
  { id: 3, lastName: "Lannister", firstName: "Jaime", age: 45 },
  { id: 4, lastName: "Stark", firstName: "Arya", age: 16 },
  { id: 5, lastName: "Targaryen", firstName: "Daenerys",  },
  { id: 6, lastName: "Melisandre", firstName:"ok", age: 150 },
  { id: 7, lastName: "Clifford", firstName: "Ferrara", age: 44 },
  { id: 8, lastName: "Frances", firstName: "Rossini", age: 36 },
  { id: 9, lastName: "Roxie", firstName: "Harvey", age: 65 },
];

const paginationModel = { page: 0, pageSize: 5 };

const About = () => {
  return (
    <>
      <div className=" flex flex-col item-center justify-center  w-200">
        <div className="w-[200px] flex ">About Page</div>

        <Paper sx={{ height: 400, width: "80%" }}>
          <DataGrid
            rows={rows}
            columns={columns}
            initialState={{ pagination: { paginationModel } }}
            pageSizeOptions={[5, 10]}
            checkboxSelection
            sx={{
              "& .MuiDataGrid-columnHeaders": {
                borderBottom: "2px solid #e0e0e0",
              },
              "& .MuiDataGrid-cell": {
                borderRight: "1px solid #e0e0e0",
             
              },
              "& .MuiDataGrid-columnHeader": {
                borderRight: "1px solid #e0e0e0",
                backgroundColor: " #7a7575ff",
              },
            }}
          />
        </Paper>
      </div>
    </>
  );
}

export default About;
