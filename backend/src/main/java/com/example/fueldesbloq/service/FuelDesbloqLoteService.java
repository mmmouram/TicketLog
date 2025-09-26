package com.example.fueldesbloq.service;

import com.example.fueldesbloq.model.FuelDesbloqLote;
import com.example.fueldesbloq.repository.FuelDesbloqLoteRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

/**
 * Serviço para operações de negócio relacionadas a lotes de cartões para desbloqueio em massa.
 * Responsável por orquestrar regras de negócio e interagir com o repositório JPA.
 */
@Service
public class FuelDesbloqLoteService {

    private final FuelDesbloqLoteRepository loteRepository;

    public FuelDesbloqLoteService(FuelDesbloqLoteRepository loteRepository) {
        this.loteRepository = loteRepository;
    }

    /**
     * Lista todos os lotes de um cliente e tipo de cartão, ordenados por data de cadastro decrescente.
     *
     * @param cdCliente    código do cliente
     * @param cdTipoCartao código do tipo de cartão
     * @return lista de lotes encontrados
     */
    @Transactional(readOnly = true)
    public List<FuelDesbloqLote> listarPorClienteETipoCartao(Integer cdCliente, Integer cdTipoCartao) {
        return loteRepository.findByCdClienteAndCdTipoCartaoOrderByDtCadastroDesc(cdCliente, cdTipoCartao);
    }

    /**
     * Lista todos os lotes de um cliente.
     *
     * @param cdCliente código do cliente
     * @return lista de lotes encontrados
     */
    @Transactional(readOnly = true)
    public List<FuelDesbloqLote> listarPorCliente(Integer cdCliente) {
        return loteRepository.findByCdCliente(cdCliente);
    }

    /**
     * Lista todos os lotes de um tipo de cartão.
     *
     * @param cdTipoCartao código do tipo de cartão
     * @return lista de lotes encontrados
     */
    @Transactional(readOnly = true)
    public List<FuelDesbloqLote> listarPorTipoCartao(Integer cdTipoCartao) {
        return loteRepository.findByCdTipoCartao(cdTipoCartao);
    }

    /**
     * Busca um lote pelo seu ID.
     *
     * @param id identificador do lote
     * @return Optional com o lote, se encontrado
     */
    @Transactional(readOnly = true)
    public Optional<FuelDesbloqLote> buscarPorId(Long id) {
        return loteRepository.findById(id);
    }

    /**
     * Cria um novo lote de cartões.
     *
     * @param lote entidade a ser criada
     * @return lote criado
     */
    @Transactional
    public FuelDesbloqLote criar(FuelDesbloqLote lote) {
        return loteRepository.save(lote);
    }

    /**
     * Atualiza um lote existente.
     *
     * @param id   identificador do lote
     * @param lote dados atualizados
     * @return lote atualizado
     * @throws IllegalArgumentException se o lote não existir
     */
    @Transactional
    public FuelDesbloqLote atualizar(Long id, FuelDesbloqLote lote) {
        FuelDesbloqLote existente = loteRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Lote não encontrado: " + id));
        existente.setCdCliente(lote.getCdCliente());
        existente.setCdTipoCartao(lote.getCdTipoCartao());
        existente.setDtCadastro(lote.getDtCadastro());
        existente.setDtFinalizacao(lote.getDtFinalizacao());
        existente.setNrQuantidadeCartao(lote.getNrQuantidadeCartao());
        existente.setNrDesbloqueados(lote.getNrDesbloqueados());
        existente.setNrCartUsuCanc(lote.getNrCartUsuCanc());
        return loteRepository.save(existente);
    }

    /**
     * Remove um lote pelo seu ID.
     *
     * @param id identificador do lote
     */
    @Transactional
    public void remover(Long id) {
        loteRepository.deleteById(id);
    }
}