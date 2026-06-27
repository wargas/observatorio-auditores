import { Grid } from "@/components/grid";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { loadData } from "@/lib/load-data";
import { ColDef } from "ag-grid-community";
import { range, sortBy } from "lodash";
import Form from "next/form";

export default async function Home({ searchParams }: PageProps<"/">) {

  const { mes, ano } = await searchParams

  const defaultMes = String(mes ?? new Date().getMonth())
  const defaultAno = String(ano ?? new Date().getFullYear())

  const data = await loadData(defaultAno, defaultMes)

  const columns = [
    { field: "r_cpf", headerName: "CPF" },
    { field: "r_matricula", headerName: "MATRICULA" },
    { field: "r_nome", headerName: "NOME", width: 200 },
    { field: "r_data_admissao", headerName: "DATA_ADMISSAO" },
    // { field: "r_data_exoneracao", headerName: "DATA_EXONERACAO" },
    // { field: "r_data_aposentadoria", headerName: "DATA_APOSENTADORIA" },
    // { field: "r_carga_horaria_semanal", headerName: "CARGA_HORARIA_SEMANAL" },
    // { field: "r_tabela", headerName: "TABELA" },
    // { field: "r_matriz", headerName: "MATRIZ" },
    { field: "r_classe", headerName: "CLASSE" },
    // { field: "r_faixa", headerName: "FAIXA" },
    // { field: "r_categoria", headerName: "CATEGORIA" },
    // { field: "r_cargo", headerName: "CARGO" },
    { field: "r_vencimento_cargo", headerName: "VENCIMENTO_CARGO" },
    { field: "r_funcao", headerName: "FUNCAO" },
    { field: "r_gratificacao_funcao", headerName: "GRATIFICACAO_FUNCAO" },
    { field: "r_remuneracao", headerName: "REMUNERACAO" },
    { field: "r_ferias", headerName: "FERIAS" },
    { field: "r_natalina", headerName: "NATALINA" },
    { field: "r_outras_vantagens", headerName: "OUTRAS_VANTAGENS" },
    { field: "r_total_vantagens", headerName: "TOTAL_VANTAGENS" },
    { field: "r_desconto_excedente", headerName: "DESCONTO_EXCEDENTE" },
    { field: "r_descontos_faltas", headerName: "DESCONTOS_FALTAS" },
    { field: "r_descontos_previdencia", headerName: "DESCONTOS_PREVIDENCIA" },
    { field: "r_imposto_renda", headerName: "IMPOSTO_RENDA" },
    { field: "r_descontos_compulsorios", headerName: "DESCONTOS_COMPULSORIOS" },
    { field: "r_valor_liquido", headerName: "VALOR_LIQUIDO" },
    { field: "r_situacao_pagamento", headerName: "SITUACAO_PAGAMENTO" },
  ] satisfies ColDef[]

  return (
    <div className="p-4">

      <Card>
        <CardHeader>
          <Form action="" className="flex items-center gap-4">

            <Select defaultValue={defaultMes} name="mes">
              <SelectTrigger className="w-40">
                <SelectValue placeholder={"MES"} />
              </SelectTrigger>
              <SelectContent>
                {range(1, 13).map(mes => (
                  <SelectItem value={mes.toString()} key={mes}>{mes}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select defaultValue={defaultAno} name="ano">
              <SelectTrigger className="w-40">
                <SelectValue placeholder={"ANO"} />
              </SelectTrigger>
              <SelectContent>
                {range(2024, 2027).map(ano => (
                  <SelectItem value={ano.toString()} key={ano}>{ano}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button type="submit">Filtrar</Button>

            <div className="ml-auto">{data.length} Itens</div>

          </Form>
        </CardHeader>
        <CardContent className="p-0">
          <div className="h-[80vh]">
            <Grid columnDefs={columns} rowData={data} />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
