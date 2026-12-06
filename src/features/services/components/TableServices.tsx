'use client'

import { TableComponent } from '@/src/shared/components/table/TableComponent'
import { tableFeatures, columnFilteringFeature, rowPaginationFeature, rowSortingFeature, createFilteredRowModel, createSortedRowModel, createPaginatedRowModel, globalFilteringFeature, useTable, createColumnHelper } from '@tanstack/react-table';
import { ServiceInfo } from '../types/serviceTypes';
import SearchFilter from '@/src/shared/components/filters/SearchFilter';
import { TablePagination } from '@/src/shared/components/table/TablePagination';
import { Card, CardHeader, CardTitle, CardDescription, CardAction, CardContent, CardFooter } from '@/src/shared/components/ui/card';
import { clsx } from 'cn';
import { format } from "date-fns";
import DropdownOptionsServices from './DropdownOptionsServices';
import ButtonRecoverService from './ButtonRecoverService';

interface Props {
    services: ServiceInfo[];
}

const columnHelper = createColumnHelper<ServiceInfo>();

export default function TableServices({ services }: Props) {

    const features = tableFeatures({
        rowPaginationFeature,
        columnFilteringFeature,
        globalFilteringFeature,
        rowSortingFeature,
        filteredRowModel: createFilteredRowModel(),
        sortedRowModel: createSortedRowModel(),
        paginatedRowModel: createPaginatedRowModel(),
    });

    const columns = [
        columnHelper.accessor('client.name', {
            header: 'Nombre Cliente',
            cell: (info) => info.getValue(),
        }),
        columnHelper.accessor('status', {
            header: () => <span>Status</span>,
            cell: (info) => info.getValue(),
        }),
        columnHelper.accessor('serviceType', {
            header: () => <span>Tipo de Servicio</span>,
            cell: (info) => info.getValue(),
        }),
        columnHelper.accessor('site.affiliationNumber', {
            header: () => <span>Id</span>,
            cell: (info) => info.getValue(),
        }),
        columnHelper.accessor('scheduledAt', {
            header: () => <span>Fecha</span>,
            cell: (info) =>{
                const date = info.getValue();
                const currentDate = format(new Date(date), "dd/MM/yyyy")
                return (
                    <div>
                        {currentDate}
                    </div>
                )
            }
        }),
        columnHelper.accessor('siteId', {
            header: () => <span>Hora</span>,
            cell: (info) =>{
                const date = info.row.original.scheduledAt
                const currentDate = format(new Date(date), "HH:mm")
                
                return (
                    <div>
                        {currentDate} hrs
                    </div>
                )
            }
        }),
        columnHelper.accessor('engenieer.name', {
            header: () => <span>Ingeniero asignado</span>,
            cell: (info) => info.getValue(),
        }),
        columnHelper.accessor('id', {
            header: () => <span>Opciones</span>,
            cell: (info) => {
                const id = info.getValue();
                const isActive = info.row.original.isActive
                return (
                    <>
                        {
                            isActive === 'active' 
                                ?   <DropdownOptionsServices serviceId={id} />
                                :   <ButtonRecoverService serviceId={id} />
                        }
                    </>
                )
            }
        }),
    ];

    const table = useTable({
        features,
        columns,
        data: services,
        initialState: {
            globalFilter: ''
        }
    });

  return (
        <Card>
            <CardHeader>
                <CardTitle>Tabla De Servicios</CardTitle>
                <CardDescription>Da seguimiento a todos los servicios registrados.</CardDescription>
                <CardAction>
                    <SearchFilter 
                        placeholder='Buscar servicio...'
                        value={table.state.globalFilter ?? ''}
                        onChange={(value)=> table.setGlobalFilter(value)}
                    />
                </CardAction>
            </CardHeader>
            <CardContent>
                <TableComponent
                    table={table}
                    columnsLength={columns.length}
                    noResultsMessage="No se encontraron servicios relacionados."
                    getRowClassName={(row) =>
                        clsx(
                            row.original.isActive === 'active'
                                ? 'transition-opacity'
                                : 'opacity-30 transition-opacity'
                        )
                    }
                />
            </CardContent>
            <CardFooter>
                <TablePagination 
                    table={table}
                />
            </CardFooter>
        </Card>
  )
}
