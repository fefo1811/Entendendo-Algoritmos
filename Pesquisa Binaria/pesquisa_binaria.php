<?php

function pesquisa_binaria($lista, $numero_procurado) 
{
    $comeco_lista = 0;
    $fim_lista = count($lista) - 1;

    while ($comeco_lista <= $fim_lista) {
        $indice_valor_meio = floor(($comeco_lista + $fim_lista) / 2);

        if ($lista[$indice_valor_meio] == $numero_procurado) return $indice_valor_meio;
        else if ($lista[$indice_valor_meio] > $numero_procurado) $fim_lista = $indice_valor_meio - 1;
        else $comeco_lista = $indice_valor_meio + 1;
    }
}

$lista = range(1, 40);
print pesquisa_binaria($lista, 10);