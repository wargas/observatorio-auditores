'use client'
import { AgGridProvider, AgGridReact, AgGridReactProps } from "ag-grid-react";
import { AllCommunityModule, type GridOptions } from "ag-grid-community";
import { themeQuartz } from 'ag-grid-community';

// to use myTheme in an application, pass it to the theme grid option
export const myTheme = themeQuartz
    .withParams({
        borderColor: "#5B535326",
        borderRadius: 0,
        browserColorScheme: "light",
        fontFamily: {
            googleFont: "Inter",
        },
        fontSize: 13,
        wrapperBorder: true,
        wrapperBorderRadius: 0
    });

const modules = [AllCommunityModule]

export function Grid({ rowData, columnDefs }: AgGridReactProps) {
    return (
        <AgGridProvider modules={modules}>
            <AgGridReact gridOptions={{
                pagination: true
            }} theme={myTheme} rowData={rowData} columnDefs={columnDefs} />
        </AgGridProvider>
    )
}