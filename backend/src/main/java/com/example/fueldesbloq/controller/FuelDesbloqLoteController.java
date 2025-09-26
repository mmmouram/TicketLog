package com.example.fueldesbloq.controller;

import com.example.fueldesbloq.model.FuelDesbloqLote;
import com.example.fueldesbloq.service.FuelDesbloqLoteService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

/**
 * Controller REST para operações sobre lotes de cartões para desbloqueio em massa.
 * Modernização do fluxo de desbloqueio de lote (lote_embosse) do sistema legado CFML.
 */
@RestController
@RequestMapping("/api/fuel-desbloq-lotes")
@Tag(name = "FuelDesbloqLote", description = "Operações de desbloqueio de lote de cartões")
public class FuelDesbloqLoteController {

    private final FuelDesbloqLoteService loteService;

    public FuelDesbloqLoteController(FuelDesbloqLoteService loteService) {
        this.loteService = loteService;
    }

    @Operation(summary = "Lista todos os lotes de um cliente e tipo de cartão")
    @GetMapping
    public ResponseEntity<List<FuelDesbloqLote>> listarPorClienteETipoCartao(
            @RequestParam(required = false) Integer cdCliente,
            @RequestParam(required = false) Integer cdTipoCartao
    ) {
        List<FuelDesbloqLote> lotes;
        if (cdCliente != null && cdTipoCartao != null) {
            lotes = loteService.listarPorClienteETipoCartao(cdCliente, cdTipoCartao);
        } else if (cdCliente != null) {
            lotes = loteService.listarPorCliente(cdCliente);
        } else if (cdTipoCartao != null) {
            lotes = loteService.listarPorTipoCartao(cdTipoCartao);
        } else {
            // Retorna todos os lotes (pouco comum, mas útil para admin)
            lotes = loteService.listarPorClienteETipoCartao(null, null);
        }
        return ResponseEntity.ok(lotes);
    }

    @Operation(summary = "Busca um lote pelo ID")
    @GetMapping("/{id}")
    public ResponseEntity<FuelDesbloqLote> buscarPorId(@PathVariable Long id) {
        Optional<FuelDesbloqLote> lote = loteService.buscarPorId(id);
        return lote.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @Operation(summary = "Cria um novo lote de cartões")
    @PostMapping
    public ResponseEntity<FuelDesbloqLote> criar(@Valid @RequestBody FuelDesbloqLote lote) {
        FuelDesbloqLote criado = loteService.criar(lote);
        return ResponseEntity.status(HttpStatus.CREATED).body(criado);
    }

    @Operation(summary = "Atualiza um lote existente")
    @PutMapping("/{id}")
    public ResponseEntity<FuelDesbloqLote> atualizar(
            @PathVariable Long id,
            @Valid @RequestBody FuelDesbloqLote lote
    ) {
        FuelDesbloqLote atualizado = loteService.atualizar(id, lote);
        return ResponseEntity.ok(atualizado);
    }

    @Operation(summary = "Remove um lote pelo ID")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remover(@PathVariable Long id) {
        loteService.remover(id);
        return ResponseEntity.noContent().build();
    }
}