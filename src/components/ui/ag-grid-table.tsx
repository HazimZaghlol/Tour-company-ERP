import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ColDef, GetRowIdParams, SizeColumnsToContentStrategy, SizeColumnsToFitGridStrategy, SizeColumnsToFitProvidedWidthStrategy, Theme } from "ag-grid-community";
import { AllCommunityModule, ModuleRegistry, themeQuartz, ValidationModule } from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import { AG_GRID_LOCALE_EG } from "@ag-grid-community/locale";
import { useTheme } from "../theme-provider.tsx";

ModuleRegistry.registerModules([AllCommunityModule, ...(process.env.NODE_ENV !== "production" ? [ValidationModule] : [])]);

interface GridExampleProps {
  columnDefs: ColDef[];
  height?: string | number;
  rowData: any;
  idField?: string;
  [key: string]: unknown;
}

export const GridData = ({ columnDefs: propColumnDefs, height = 400, rowData, idField = "Row_Id", ...props }: GridExampleProps) => {
  const [colDefs] = useState<ColDef[]>(propColumnDefs || []);
  const gridRef = useRef<AgGridReact>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const myTheme = themeQuartz.withParams({
    fontFamily: "inherit",
  });

  const defaultColDef = useMemo<ColDef>(() => {
    return {
      autoHeaderHeight: true,
    };
  }, []);

  const autoSizeStrategy = useMemo<SizeColumnsToFitGridStrategy | SizeColumnsToFitProvidedWidthStrategy | SizeColumnsToContentStrategy>(() => {
    return {
      type: "fitGridWidth",
    };
  }, []);

  const getRowId = useCallback((params: GetRowIdParams) => {
    return String(params.data.id);
  }, []);

  // const getRowStyle = useCallback((params: RowClassParams) => {
  //   if (params.rowIndex % 2 === 0) {
  //     return { backgroundColor: "#EFEFEF" };
  //   }
  // }, []);

  const localeText = useMemo<{
    [key: string]: string;
  }>(() => {
    return AG_GRID_LOCALE_EG;
  }, []);

  const { theme } = useTheme();
  document.body.dataset.agThemeMode = theme === "dark" ? "dark-blue" : "light";

  const themes = useMemo<Theme>(() => {
    return myTheme;
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleResize = () => {
      if (gridRef.current?.api) {
        gridRef.current.api.sizeColumnsToFit();
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  // No CSS transitions - just immediate, clean resizing

  return (
    <div ref={containerRef} style={{ width: "100%", height }}>
      <AgGridReact
        ref={gridRef}
        theme={themes}
        columnDefs={colDefs}
        defaultColDef={defaultColDef}
        // getRowStyle={getRowStyle}
        enableRtl={true}
        autoSizeStrategy={autoSizeStrategy}
        getRowId={getRowId}
        rowData={rowData}
        pagination={true}
        paginationPageSize={20}
        localeText={localeText}
        {...props}
      />
    </div>
  );
};
