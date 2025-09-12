<cfmodule name="Sites.GoodCard.DocType">
<html>
<head>
  <cfmodule name="Sites.GoodCard.HTMLHead">
  <cfinclude template="/comum/Functions.cfm">
</head>

<cfmodule name="Sites.GoodCard.Cabec" 
             m="34"
             t='<a href="FuelDesbloqLoteForm.cfm">Desbloqueio de Lote de Cartões</a>'><p>

<cfparam name="Form.cd_lote"  default="">

<cfif IsDefined("URL.cd_lote")>
    <cfset Form.cd_lote = URL.cd_lote>
</cfif>
<cfif isDefined('URL.cd_motivo_bloqueio')>
  <cfset Form.cd_motivo_bloqueio = URL.cd_motivo_bloqueio>
</cfif>
  

  <cfif IsDefined("Form.cdu")>

    <cfmodule name="Sites.SessionID">
  
    <cfloop index="cd" list="#Form.cdu#">
      <cfquery name="ins_temp" datasource="#Session.db#" >
          insert into  WEB_TEMPORARIA
                       (
                       cd_usuario_cartao,
                       nr_cartao,
                       nr_via_cartao,
                       cd_secao
                       )
               select  cd_usuario_cartao,
                       nr_cartao, 
                       nr_via_cartao,
                       #sessao#
                 from  CARTAO_USUARIO_CARTAO
                where  cd_usuario_cartao  =   #cd#
                  and  dt_desativacao     is  null
      </cfquery>
    </cfloop>
	
	<cfelse>
	
    <cfset sessao = "">

  </cfif>
	
  <!--- Executa procedure --->
  <cfstoredproc procedure="sp_desbloq_cartao" datasource="#Session.db#"> 
    <cfprocresult name="sp_relatorio">
    <cfprocparam type="In" cfsqltype="CF_SQL_INTEGER"             value="#Form.cd_lote#"             null="No">
    <cfprocparam type="In" cfsqltype="CF_SQL_INTEGER"         value=""                           null="Yes">
    <cfprocparam type="In" cfsqltype="CF_SQL_NUMERIC"            value="#sessao#"                   null="#Iif(sessao eq "", DE('Yes'), DE('No'))#">
    <cfprocparam type="In" cfsqltype="CF_SQL_INTEGER"      value="#Session.cd_usuario_web#"   null="No">
    <cfprocparam type="In" cfsqltype="CF_SQL_INTEGER"       value="#Session.CdUsuarioDB#"      null="No">
  	<cfprocparam type="In" cfsqltype="CF_SQL_CHAR"        value=""                           null="Yes">
  </cfstoredproc>
  <cfif sp_relatorio.RecordCount eq 0>
    <cfmodule name="Sites.alert" mensagem="N&atilde;o havia cart&otilde;es para desbloqueio.">
  </cfif>
    <ul><b>Cart&otilde;es desbloqueados com sucesso.</b></ul>

    <table cellpadding="3" cellspacing="2" align="center" class="gm_rel">
 
      <tr><td class="Titulo" colspan="2">Desbloqueio de Lote de Cart&otilde;es</td></tr>

      <tr><td class="SubTotal" colspan="2" align="right">&nbsp;</td></tr>

      <tr> 
        <th>Cart&atilde;o</th>
        <th>Identifica&ccedil;&atilde;o</th>
      </tr>

      <cfoutput query="sp_relatorio">     
        <cfmodule name="Sites.setaLinha">
        <tr class="#CorLinha#"> 
          <td align="center"><cfset lblValue("","#nr_cartao#","","cartao","")/></td>
          <td>#identificador_cartao#</td>
        </tr>

      </cfoutput>

      <tr><td colspan="4" class="FormBotao">&nbsp;</td></tr>

    </table>

<p><cfmodule name="Sites.footer">
</html>