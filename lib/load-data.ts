export async function loadData(ano: any, mes: any) {
    
    const req = await fetch(`https://api.pentaho.transparencia.pe.gov.br/pentaho/plugin/cda/api/doQuery?path=%2Fpublic%2FOpenReports%2FPortal_Producao%2FPainel_Remuneracao%2FPainel_Remuneracao.cda&dataAccessId=sql_jndi&parampara_ano=${ano}&parammes_=${mes}&paramsituacao=%25&parammatricula_=&parampara_orgao_ano_mes=SECRETARIA+DA+FAZENDA&parampesquisa_=&parampesquisa_cargo_=AUDITOR+FISCAL+DO+TESOURO+ESTA&paramoutros=3&paramlimit_=1000&paramoffset_=0`)

    const json = await req.json() as ResponseData

    
    return json.resultset.map(item => {
        const data = {} as Record<ColName, any>

        json.metadata.forEach(({ colIndex, colName, colType }) => {
            data[colName] = item[colIndex]
        })

        return data;
    })

}

type ColName = "r_instituicao" | "r_cpf" | "r_matricula" | "r_nome" | "r_data_admissao" | "r_data_exoneracao" | "r_data_aposentadoria" | "r_carga_horaria_semanal" | "r_tabela" | "r_matriz" | "r_classe" | "r_faixa" | "r_categoria" | "r_cargo" | "r_vencimento_cargo" | "r_funcao" | "r_gratificacao_funcao" | "r_remuneracao" | "r_ferias" | "r_natalina" | "r_outras_vantagens" | "r_total_vantagens" | "r_desconto_excedente" | "r_descontos_faltas" | "r_descontos_previdencia" | "r_imposto_renda" | "r_descontos_compulsorios" | "r_valor_liquido" | "r_situacao_pagamento" | "r_link"

export type ResponseData = {
    metadata: Array<{
        colName: ColName,
        colType: string
        colIndex: number
    }>
    resultset: Array<Array<string | number>>
    queryInfo: {
        totalRows: string
    }
}

