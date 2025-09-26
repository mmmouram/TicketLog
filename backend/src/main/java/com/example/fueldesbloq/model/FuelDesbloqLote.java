package com.example.fueldesbloq.model;

import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.Objects;

/**
 * Entidade que representa um lote de cartões (lote_embosse) para desbloqueio em massa.
 * Mapeia a tabela 'lote_embosse' do banco de dados.
 */
@Entity
@Table(name = "lote_embosse")
public class FuelDesbloqLote {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    // Cliente dono do lote
    @Column(name = "cd_cliente", nullable = false)
    private Integer cdCliente;

    // Tipo do cartão
    @Column(name = "cd_tipo_cartao", nullable = false)
    private Integer cdTipoCartao;

    // Data de cadastro do lote
    @Column(name = "dt_cadastro", nullable = false)
    private LocalDateTime dtCadastro;

    // Data de finalização do lote (pode ser null)
    @Column(name = "dt_finalizacao")
    private LocalDateTime dtFinalizacao;

    // Quantidade total de cartões no lote
    @Column(name = "nr_quantidade_cartao", nullable = false)
    private Integer nrQuantidadeCartao;

    // Quantidade de cartões desbloqueados
    @Column(name = "nr_desbloqueados", nullable = false)
    private Integer nrDesbloqueados = 0;

    // Quantidade de cartões/usuários cancelados
    @Column(name = "nr_cart_usu_canc", nullable = false)
    private Integer nrCartUsuCanc = 0;

    public FuelDesbloqLote() {
    }

    public FuelDesbloqLote(Long id, Integer cdCliente, Integer cdTipoCartao, LocalDateTime dtCadastro,
                           LocalDateTime dtFinalizacao, Integer nrQuantidadeCartao, Integer nrDesbloqueados,
                           Integer nrCartUsuCanc) {
        this.id = id;
        this.cdCliente = cdCliente;
        this.cdTipoCartao = cdTipoCartao;
        this.dtCadastro = dtCadastro;
        this.dtFinalizacao = dtFinalizacao;
        this.nrQuantidadeCartao = nrQuantidadeCartao;
        this.nrDesbloqueados = nrDesbloqueados;
        this.nrCartUsuCanc = nrCartUsuCanc;
    }

    public Long getId() {
        return id;
    }

    public Integer getCdCliente() {
        return cdCliente;
    }

    public void setCdCliente(Integer cdCliente) {
        this.cdCliente = cdCliente;
    }

    public Integer getCdTipoCartao() {
        return cdTipoCartao;
    }

    public void setCdTipoCartao(Integer cdTipoCartao) {
        this.cdTipoCartao = cdTipoCartao;
    }

    public LocalDateTime getDtCadastro() {
        return dtCadastro;
    }

    public void setDtCadastro(LocalDateTime dtCadastro) {
        this.dtCadastro = dtCadastro;
    }

    public LocalDateTime getDtFinalizacao() {
        return dtFinalizacao;
    }

    public void setDtFinalizacao(LocalDateTime dtFinalizacao) {
        this.dtFinalizacao = dtFinalizacao;
    }

    public Integer getNrQuantidadeCartao() {
        return nrQuantidadeCartao;
    }

    public void setNrQuantidadeCartao(Integer nrQuantidadeCartao) {
        this.nrQuantidadeCartao = nrQuantidadeCartao;
    }

    public Integer getNrDesbloqueados() {
        return nrDesbloqueados;
    }

    public void setNrDesbloqueados(Integer nrDesbloqueados) {
        this.nrDesbloqueados = nrDesbloqueados;
    }

    public Integer getNrCartUsuCanc() {
        return nrCartUsuCanc;
    }

    public void setNrCartUsuCanc(Integer nrCartUsuCanc) {
        this.nrCartUsuCanc = nrCartUsuCanc;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof FuelDesbloqLote)) return false;
        FuelDesbloqLote that = (FuelDesbloqLote) o;
        return Objects.equals(id, that.id);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id);
    }

    @Override
    public String toString() {
        return "FuelDesbloqLote{" +
                "id=" + id +
                ", cdCliente=" + cdCliente +
                ", cdTipoCartao=" + cdTipoCartao +
                ", dtCadastro=" + dtCadastro +
                ", dtFinalizacao=" + dtFinalizacao +
                ", nrQuantidadeCartao=" + nrQuantidadeCartao +
                ", nrDesbloqueados=" + nrDesbloqueados +
                ", nrCartUsuCanc=" + nrCartUsuCanc +
                '}';
    }
}