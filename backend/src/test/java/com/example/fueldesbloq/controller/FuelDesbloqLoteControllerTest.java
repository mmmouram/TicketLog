package com.example.fueldesbloq.controller;

import com.example.fueldesbloq.model.FuelDesbloqLote;
import com.example.fueldesbloq.service.FuelDesbloqLoteService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentMatchers;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.Collections;
import java.util.Optional;

import static org.hamcrest.Matchers.*;
import static org.mockito.ArgumentMatchers.*;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.doNothing;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.put;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(FuelDesbloqLoteController.class)
class FuelDesbloqLoteControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private FuelDesbloqLoteService loteService;

    private FuelDesbloqLote lote1;
    private FuelDesbloqLote lote2;

    @BeforeEach
    void setUp() {
        lote1 = new FuelDesbloqLote(
                1L,
                1,
                1,
                LocalDateTime.of(2024, 6, 1, 10, 0),
                null,
                2,
                0,
                0
        );
        lote2 = new FuelDesbloqLote(
                2L,
                1,
                1,
                LocalDateTime.of(2024, 6, 2, 11, 0),
                null,
                3,
                1,
                0
        );
    }

    @Nested
    @DisplayName("GET /api/fuel-desbloq-lotes")
    class ListarLotes {

        @Test
        @DisplayName("Deve retornar lista de lotes por cliente e tipo de cartão")
        void listarPorClienteETipoCartao() throws Exception {
            given(loteService.listarPorClienteETipoCartao(1, 1))
                    .willReturn(Arrays.asList(lote1, lote2));

            mockMvc.perform(get("/api/fuel-desbloq-lotes")
                            .param("cdCliente", "1")
                            .param("cdTipoCartao", "1"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$", hasSize(2)))
                    .andExpect(jsonPath("$[0].id", is(1)))
                    .andExpect(jsonPath("$[1].id", is(2)));
        }

        @Test
        @DisplayName("Deve retornar lista vazia se não houver lotes")
        void listarVazio() throws Exception {
            given(loteService.listarPorClienteETipoCartao(99, 99))
                    .willReturn(Collections.emptyList());

            mockMvc.perform(get("/api/fuel-desbloq-lotes")
                            .param("cdCliente", "99")
                            .param("cdTipoCartao", "99"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$", hasSize(0)));
        }
    }

    @Nested
    @DisplayName("GET /api/fuel-desbloq-lotes/{id}")
    class BuscarPorId {

        @Test
        @DisplayName("Deve retornar lote existente por ID")
        void buscarPorIdExistente() throws Exception {
            given(loteService.buscarPorId(1L)).willReturn(Optional.of(lote1));

            mockMvc.perform(get("/api/fuel-desbloq-lotes/1"))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.id", is(1)))
                    .andExpect(jsonPath("$.cdCliente", is(1)));
        }

        @Test
        @DisplayName("Deve retornar 404 se lote não existir")
        void buscarPorIdInexistente() throws Exception {
            given(loteService.buscarPorId(99L)).willReturn(Optional.empty());

            mockMvc.perform(get("/api/fuel-desbloq-lotes/99"))
                    .andExpect(status().isNotFound());
        }
    }

    @Nested
    @DisplayName("POST /api/fuel-desbloq-lotes")
    class CriarLote {

        @Test
        @DisplayName("Deve criar novo lote e retornar 201")
        void criarLote() throws Exception {
            FuelDesbloqLote novo = new FuelDesbloqLote(
                    null, 1, 1, LocalDateTime.of(2024, 6, 3, 12, 0), null, 5, 0, 0
            );
            FuelDesbloqLote criado = new FuelDesbloqLote(
                    3L, 1, 1, LocalDateTime.of(2024, 6, 3, 12, 0), null, 5, 0, 0
            );
            given(loteService.criar(ArgumentMatchers.any(FuelDesbloqLote.class))).willReturn(criado);

            String json = """
                    {
                        "cdCliente": 1,
                        "cdTipoCartao": 1,
                        "dtCadastro": "2024-06-03T12:00:00",
                        "dtFinalizacao": null,
                        "nrQuantidadeCartao": 5,
                        "nrDesbloqueados": 0,
                        "nrCartUsuCanc": 0
                    }
                    """;

            mockMvc.perform(post("/api/fuel-desbloq-lotes")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(json))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.id", is(3)))
                    .andExpect(jsonPath("$.cdCliente", is(1)))
                    .andExpect(jsonPath("$.nrQuantidadeCartao", is(5)));
        }
    }

    @Nested
    @DisplayName("PUT /api/fuel-desbloq-lotes/{id}")
    class AtualizarLote {

        @Test
        @DisplayName("Deve atualizar lote existente")
        void atualizarLote() throws Exception {
            FuelDesbloqLote atualizado = new FuelDesbloqLote(
                    1L, 1, 1, LocalDateTime.of(2024, 6, 1, 10, 0), null, 10, 2, 1
            );
            given(loteService.atualizar(eq(1L), ArgumentMatchers.any(FuelDesbloqLote.class)))
                    .willReturn(atualizado);

            String json = """
                    {
                        "cdCliente": 1,
                        "cdTipoCartao": 1,
                        "dtCadastro": "2024-06-01T10:00:00",
                        "dtFinalizacao": null,
                        "nrQuantidadeCartao": 10,
                        "nrDesbloqueados": 2,
                        "nrCartUsuCanc": 1
                    }
                    """;

            mockMvc.perform(put("/api/fuel-desbloq-lotes/1")
                            .contentType(MediaType.APPLICATION_JSON)
                            .content(json))
                    .andExpect(status().isOk())
                    .andExpect(jsonPath("$.id", is(1)))
                    .andExpect(jsonPath("$.nrQuantidadeCartao", is(10)))
                    .andExpect(jsonPath("$.nrDesbloqueados", is(2)))
                    .andExpect(jsonPath("$.nrCartUsuCanc", is(1)));
        }
    }

    @Nested
    @DisplayName("DELETE /api/fuel-desbloq-lotes/{id}")
    class RemoverLote {

        @Test
        @DisplayName("Deve remover lote existente e retornar 204")
        void removerLote() throws Exception {
            doNothing().when(loteService).remover(1L);

            mockMvc.perform(delete("/api/fuel-desbloq-lotes/1"))
                    .andExpect(status().isNoContent());
        }
    }
}