package com.example.fueldesbloq.repository;

import com.example.fueldesbloq.model.FuelDesbloqLote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repositório JPA para a entidade FuelDesbloqLote (lote_embosse).
 * Permite operações CRUD e consultas customizadas sobre lotes de cartões para desbloqueio em massa.
 */
@Repository
public interface FuelDesbloqLoteRepository extends JpaRepository<FuelDesbloqLote, Long> {

    /**
     * Busca todos os lotes de um cliente e tipo de cartão, ordenados pela data de cadastro decrescente.
     *
     * @param cdCliente     código do cliente
     * @param cdTipoCartao  código do tipo de cartão
     * @return lista de lotes encontrados
     */
    List<FuelDesbloqLote> findByCdClienteAndCdTipoCartaoOrderByDtCadastroDesc(Integer cdCliente, Integer cdTipoCartao);

    /**
     * Busca todos os lotes de um cliente.
     *
     * @param cdCliente código do cliente
     * @return lista de lotes encontrados
     */
    List<FuelDesbloqLote> findByCdCliente(Integer cdCliente);

    /**
     * Busca todos os lotes de um tipo de cartão.
     *
     * @param cdTipoCartao código do tipo de cartão
     * @return lista de lotes encontrados
     */
    List<FuelDesbloqLote> findByCdTipoCartao(Integer cdTipoCartao);

}