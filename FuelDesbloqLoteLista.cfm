<cfmodule name="Sites.GoodCard.DocType"><html><head>
<cfinclude template="/Comum/Functions.cfm"><cfmodule name="Sites.GoodCard.HTMLHead"><cfoutput><script language="JavaScript">
  	
    function Detail(u, c){
     <cfif Session.fl_cartao_veic>
      window.open("FuelCadVeicDetail.cfm?cd_usuario_cartao=" + u + "&nr_cartao=" + c, c,"height=500,width=700,status=1,scrollbars=1,resizable=1")
     <cfelse>
      window.open("FuelCadMotDetailC.cfm?cd_usuario_cartao=" + u + "&nr_cartao=" + c, c,"height=500,width=700,status=1,scrollbars=1,resizable=1")
     </cfif>
      }    
	  
	function submitForm(){  
		fl = 0
		for (i = 0; i < document.Form.length; i++) {
			if(document.Form.elements[i].checked){
				fl++
			}
		}
		if(fl == 0){
			Swal.fire('','Selecione pelo menos um usuário para o desbloqueio.','warning');
			return;
		}

		Swal.fire({
			title: '<strong>Atenção</strong>',
			icon: 'question',
			html: 'Confirma desbloqueio dos usu&aacute;rios selecionados?',
			showCancelButton: true,
			confirmButtonColor: '##5e9fcc',
			cancelButtonText: "Cancelar",
			confirmButtonText: 'OK'
		}).then(result => {
			if (result.isConfirmed) {
				gE('Form').submit();
			}
		}); 
		
	}

    
    
    
    function InvertSel(){
      for (i = 0; i < document.Form.length; i++) {
       document.Form.elements[i].checked = ! document.Form.elements[i].checked
      }
     }
     function SelAll(){
      for (i = 0; i < document.Form.length; i++) {
       document.Form.elements[i].checked = true
      }
     }
     function SelNone(){
      for (i = 0; i < document.Form.length; i++) {
       document.Form.elements[i].checked = false
      }
     }
 
 </script></cfoutput><style>.input { border : 1px solid Gray; color : Black; height : 20; width : 70; font-size : xx-small;}</style></head><cfmodule name="Sites.GoodCard.Cabec" m="34" t='<a href="FuelDesbloqLoteForm.cfm">Desbloqueio de Lote de Cartões</a>'><p>
 <cfquery name="sel_lote" datasource="#Session.db#" > 
 	select 
	 	L.cd_lote_embosse, 
		BCUC.cd_bloqueio, 
		L.dt_cadastro, 
		L.nr_quantidade_cartao, 
	 	UC.cd_usuario_cartao, 
		CUC.nr_cartao, 
		CUC.identificador_cartao 
	from 
	 	BLOQUEIO_CARTAO_USUARIO_CARTAO BCUC, 
		LOTE_EMBOSSE L, 
		CARTAO_USUARIO_CARTAO CUC, 
		USUARIO_CARTAO UC, MOTIVO_BLOQUEIO MB, 
		BLOQUEIO B 
	where 
		L.cd_lote_embosse = CUC.cd_lote_embosse 
		and CUC.nr_cartao = BCUC.nr_cartao 
		and CUC.nr_via_cartao = BCUC.nr_via_cartao 
		and CUC.cd_usuario_cartao = UC.cd_usuario_cartao 
		and CUC.dt_desativacao is null 
		and B.cd_bloqueio = BCUC.cd_bloqueio 
		and B.cd_motivo_bloqueio = MB.cd_motivo_bloqueio 
		and MB.cd_motivo_bloqueio = #url.cd_motivo_bloqueio# 
		and L.cd_lote_embosse = #URL.cd_lote_embosse# 
		and B.cd_cliente = L.cd_cliente 
		and B.cd_tipo_cartao = L.cd_tipo_cartao 
		and L.cd_cliente = #Session.cd_cliente# 
		and L.cd_tipo_cartao = #Session.cd_tipo_cartao# 
		and not exists (select dt_desbloqueio from BLOQUEIO_CARTAO_USUARIO_CARTAO where cd_bloqueio = BCUC.cd_bloqueio and dt_desbloqueio is not null) 
		order by CUC.identificador_cartao asc 
	</cfquery>
	<form name="Form" id="Form" action="FuelDesbloqLoteOk.cfm" method="post">
		<table cellpadding="3" cellspacing="2" align="center" class="gm_rel">
			<tr><td class="Titulo" colspan="4">&nbsp;</td></tr>
			<tr><td class="quebra" colspan="4">C&oacute;digo Lote de cart&otilde;es: 
				<cfoutput query="sel_lote" group="cd_lote_embosse"> 
					#url.cd_lote_embosse# 
					<input type="Hidden" name="cd_lote" value="#cd_lote_embosse#">
					<input type="Hidden" name="cd_motivo_bloqueio" value="#URL.cd_motivo_bloqueio#">
					<input type="Hidden" name="nr_quantidade_cartao" value="#nr_quantidade_cartao#">
				</cfoutput></td>
			</tr>
			<tr><td class="SubTotal" colspan="4" align="right">Quantidade de Cart&otilde;es: <cfoutput>#sel_lote.RecordCount#</cfoutput></td></tr>
			<tr><th>Selecione</th><th>Data de gera&ccedil;&atilde;o</th><th>Cart&atilde;o</th><th>Identifica&ccedil;&atilde;o</th></tr>
				<cfif sel_lote.RecordCount eq 0>
					<tr><td class="LinhaBranca" colspan="3">Nenhum registro encontrado.</td></tr>
				<cfelse>
					<cfoutput query="sel_lote">
					<cfmodule name="Sites.setaLinha">
					<tr class="#CorLinha#">
						<td nowrap align="center"><input type="checkbox" name="cdu" value="#cd_usuario_cartao#"></td>
						<td align="center">#dataMask(dt_cadastro,"dd/mm/yyy")#</td>
						<td align="center"><a href="javascript:Detail(#cd_usuario_cartao#, '#criptografarCartao(nr_cartao)#')"><cfset lblValue("",nr_cartao,"","cartao","") /></a></td>
						<td>#identificador_cartao#</td>
					</tr>
					</cfoutput>
				</cfif>
			<tr>
				<td colspan="4" class="FormBotao">
					<input type="button" value="Continuar" onclick="submitForm()"></td>
				</tr>
		</table>
	</form>
	<cfif sel_lote.RecordCount gt 0>
		<table border="0" cellpadding="3" cellspacing="2" align="center">
			<tr>
				<td align="center" style="text-align: center;">
					<font face="Verdana,Helvetica,Arial" size="1">
					<a href="javascript:SelAll()">Seleciona todos</a> | <a href="javascript:InvertSel()">Inverte sele&ccedil;&atilde;o</a><br>
					<a href="javascript:SelNone()">Limpa sele&ccedil;&atilde;o</a></font>
				</td>
			</tr>
		</table>
		</cfif><ul><small><cfif sel_lote.RecordCount neq 0> Para realizar o desbloqueio do Usu&aacute;rio clique sob o <b>[ Cart&atilde;o ]</b> ou selecione os usu&aacute;rios e clique em <b>[continuar]</b>.<br></cfif></small></ul><p><cfmodule name="Sites.footer">
</html>
