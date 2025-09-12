<cf_ui_doctype/>
<cf_ui_html>
	<cf_ui_head>
		<cfmodule name="Sites.GoodCard.HTMLHeadHtml5">
		<cfinclude template="/comum/functions.cfm" />
		<script src="/Comum/js/jquery.js"></script>
		<cfinclude template="/Comum/RastreamentoEntregaCartaoHeader.cfm"/>
	
		<script>
			function confirmDesbloquearTodos(c,a){
				Swal.fire({
					title: '<strong>Atenção</strong>',
					icon: 'question',
					html: 'Confirma o desbloqueio imediato de todos os cart&otilde;es deste bloqueio?' ,
					showCancelButton: true,
					confirmButtonColor: '#5e9fcc',
					cancelButtonText: "Cancelar",
					confirmButtonText: 'OK',
					
				}).then(function(result) {
					if (result.isConfirmed) {
						Swal.fire({
							title: '<strong>Atenção</strong>',
							icon: 'question',
							html: 'O desbloqueio ser&aacute; imediato e nao poder&aacute; ser desfeito. Confirma?' ,
							showCancelButton: true,
							confirmButtonColor: '#5e9fcc',
							cancelButtonText: "Cancelar",
							confirmButtonText: 'OK',
						
						}).then(function(isConfirm) {
							if (isConfirm.value) {
								window.location.replace('FuelDesbloqLoteOk.cfm?cd_lote='+ c +'&cd_motivo_bloqueio= ' + a);
								return true;
						  }
						}); 
				  
					}
				}); 
				return false;
			}

			function handleClickVisualizacaoCartao(codigoLoteEmbosse, codigoMotivoBloqueio) {
				sweetConfirm2Html('Confirma a visualiza&ccedil;&atilde;o de todos os cart&otilde;es contidos no Lote.')
					.then(result => {
						if (result.isConfirmed) {
							window.location.href = "FuelDesbloqLoteLista.cfm?cd_lote_embosse=" + codigoLoteEmbosse + "&cd_motivo_bloqueio=" + codigoMotivoBloqueio;
						}
					});
			}

		</script>
	</cf_ui_head>
	<cf_ui_body>

		<cf_ui_cabecalho
					m="34"
					t="Desbloqueio de Lote de Cartões"><p>

		<!--- Executa procedure --->
		<cfquery name="sp_lote" datasource="#Session.db#">
			execute	sp_info_lote_web 
						<cfqueryparam cfsqltype="CF_SQL_INTEGER"  value="#Session.cd_cliente#"      null="No">,
						<cfqueryparam cfsqltype="CF_SQL_INTEGER"  value="#Session.cd_tipo_cartao#"  null="No">,
						<cfqueryparam cfsqltype="CF_SQL_CHAR"     value="S"                         null="No">
		</cfquery>

		<cfif sp_lote.RecordCount eq 0>
			<cfmodule name="Sites.alert" mensagem="N&atilde;o h&aacute; cart&otilde;es para desbloqueio.">
		</cfif>

		<cfset ver = sp_lote.nr_quantidade_cartao - sp_lote.nr_cart_usu_canc>
		<!--- <cfif (nr_bloqueados eq  0) or  (ver eq 0)>
		<cfmodule name="Sites.Alert" mensagem="N&atilde;o h&aacute; lote de cart&otilde;es para desbloquear.">
		</cfif>
		--->
		<main class="wrap gm_form" id="main">
			<cf_ui_titulo id="labelgroup"><span class="hidden">N&atilde;o h&aacute; cart&otilde;es para desbloqueio.</span></cf_ui_titulo>
			<table class="boxedBody cellpadding3 cellspacing2 gm_rel">
				<tr>
					<th>Lote Cart&otilde;es</th>
					
					<th>Qtde Cart&otilde;es</th>
					<th>Usu&aacute;rio e/ou Cart&atilde;o<br> Cancelado</th>
					<th>Cart&otilde;es Bloqueados</th>
					<th>Cart&otilde;es Desbloqueados</th>
					<th>Motivo Bloqueio</th>
					<th>Status Entrega</th>
					<cfif sp_lote.RecordCount neq 0>
						<th>Embosse</th>
						<th>&nbsp;</th>
					<cfelse>
						<th colspan="2">Embosse</th>
					</cfif>
				</tr>
				
				<cfset fl_possui_cartoes = "N">
				<cfoutput query="sp_lote">

					<!--- Verifica se o lote tem cartões para serem desbloqueados --->
					<cfquery name="sel_cartoes" datasource="#Session.db#" >
						Select	LE.cd_lote_embosse,
								LE.dt_finalizacao
							From	LOTE_EMBOSSE			LE
						Where	exists	(	Select	1
															From	BLOQUEIO_CARTAO_USUARIO_CARTAO	BCUC,
																			BLOQUEIO												B,
																			MOTIVO_BLOQUEIO									MB,
																			CARTAO_USUARIO_CARTAO						CUC,
																			USUARIO_CARTAO									UC
															Where	CUC.nr_cartao                   =	BCUC.nr_cartao
																And		CUC.nr_via_cartao               =	BCUC.nr_via_cartao
															And		BCUC.cd_bloqueio								=	B.cd_bloqueio
																And		B.cd_motivo_bloqueio						=	MB.cd_motivo_bloqueio
																And		MB.cd_motivo_bloqueio						=	<cfqueryparam cfsqltype="CF_SQL_INTEGER" value="#sp_lote.cd_motivo_bloqueio#">
																And		CUC.dt_desativacao							is	null
																And		CUC.cd_lote_embosse							=	LE.cd_lote_embosse	
																And		BCUC.dt_desbloqueio							is	null
																And		CUC.cd_usuario_cartao						=	UC.cd_usuario_cartao
																And		UC.dt_cancelamento							is	null)
							And	LE.cd_lote_embosse		=					<cfqueryparam cfsqltype="CF_SQL_INTEGER" value="#sp_lote.cd_lote_embosse#">
					</cfquery>
					
					<cfif sel_cartoes.RecordCount gt 0 >
						
						<cfset fl_possui_cartoes = "S">
						
						<cfmodule name="Sites.setaLinha">
						<cfset nr_bloqueados = sp_lote.nr_quantidade_cartao - sp_lote.nr_desbloqueados -  sp_lote.nr_cart_usu_canc>
						<cfset ver = sp_lote.nr_quantidade_cartao - sp_lote.nr_cart_usu_canc>
						<cfif (nr_bloqueados neq  0) and  (ver neq 0)>
							<tr class="#CorLinha#">
								<td align="right"><a href="javascript:handleClickVisualizacaoCartao('#cd_lote_embosse#', '#cd_motivo_bloqueio#')"><cfset lblValue("","#cd_lote_embosse#","","nr","")></a></td>
								<td align="right"><cfset lblValue("","#nr_quantidade_cartao#","","nr","")></td>
								<td align="right"><cfset lblValue("","#nr_cart_usu_canc#","","nr","")></td>
								<td align="right"><cfset lblValue("","#nr_bloqueados#","","nr","")></td>
								<td align="right"><cfset lblValue("","#nr_desbloqueados#","","nr","")></td>
								<td align="left"><cfset lblValue("","#ds_motivo_bloqueio#","","alfa","")></td>
								<td align="center"><cfmodule name="Sites.GoodCard.GoodManager.LinkRastreamentoEntregaCartao" cd_lote_embosse="#cd_lote_embosse#" icon="true" iconSize="16" ></td>
								<td align="left"><cfset lblValue("","#dt_cadastro#","","dt","")></td>
								<td align="center"><input type="Button" value="Desbloquear" onclick="return confirmDesbloquearTodos(#cd_lote_embosse#,#cd_motivo_bloqueio#)"></td>
							</tr>
						</cfif>
					</cfif>
				</cfoutput>
						
				<cfif fl_possui_cartoes eq "N">
					<tr>
						<td class="LinhaBranca" colspan="8">Nenhum registro encontrado.</td>
					</tr>
				</cfif>
			</table>
			<cf_ui_botoes>
				
			</cf_ui_botoes>

		</main>
		<cfif sp_lote.RecordCount neq 0>
			<cfset sMensagem = "Para realizar o desbloqueio do Lote de Cart&otilde;es clique em <strong>[ Desbloquear ]</strong>.<br>
			Para visualizar os usu&aacute;rios contidos no Lote de Cart&otilde;es clique sobre <strong>[ C&oacute;digo ]</strong>." />
			<cf_ui_mensagem img="1" msg="#sMensagem#"  tam="100%"/>
		</cfif>

		<cfmodule name="Sites.footer">
	</cf_ui_body>
</cf_ui_html>
