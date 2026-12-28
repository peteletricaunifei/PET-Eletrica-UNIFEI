---
titulo: Rastreador Solar de Duplo Eixo
resumo: Um protótipo que move placas solares para acompanhar o sol ao longo do dia e do ano, medindo quanto de energia a mais ele gera em relação a placas fixas.
frentes: [pesquisa]
imagem: ../../assets/fotos/rastreador-solar.jpg
imagemAlt: Fileiras de placas solares montadas em rastreadores que giram para acompanhar o sol
situacao: andamento
ano: 2026
cargaHoraria: 300
inicio: 2026-01-05
fim: 2026-12-19
ordem: 1
destaque: true
---

## Por que este projeto

A demanda por energia cresce e as fontes renováveis ganham espaço. Uma forma comprovada de aumentar a geração fotovoltaica é fazer a placa seguir o sol nos planos horizontal e vertical, com um **rastreador de duplo eixo**. Estudos mostram que sistemas híbridos, com sensores de luz (LDR, um resistor que muda com a claridade) e posição por GPS, chegam a 33,23% de eficiência, enquanto sistemas fixos dificilmente passam de 30%.

O prédio do **QMAP**, do Instituto de Sistemas Elétricos e Energia (ISEE) da UNIFEI, oferece a estrutura: **9 placas e 1 inversor** disponíveis para o projeto, além do apoio de professores e servidores. Itajubá recebe, em média, cerca de 1.500 kWh/m² de irradiação solar por ano.

## O que o grupo vai construir

- Um **protótipo funcional** de rastreador de duplo eixo no campus;
- Um **sistema de controle com ESP32** (uma pequena placa programável), que combina sensores LDR e GPS e usa um controlador PID (proporcional, integral e derivativo) com parâmetros otimizados automaticamente;
- Uma **interface de monitoramento** pela internet, no modelo da Internet das Coisas (IoT);
- A **comparação da energia gerada** com placas fixas, com análise estatística dos resultados.

## Como o trabalho é dividido

O projeto funciona com três subequipes, com rodízio de funções para que todos passem por todas as áreas:

- **Estrutura:** projeto mecânico, modelagem 3D e simulação dos esforços;
- **Comunicação:** programação do ESP32 e do sistema de controle;
- **Materiais e Pesquisa:** escolha dos componentes e fundamentação teórica.

## Resultados esperados

Um protótipo operando, um software de monitoramento e artigos científicos com os dados de eficiência. O projeto também forma os PETianos em energia renovável, gestão de projetos e trabalho multidisciplinar, alinhado aos Objetivos de Desenvolvimento Sustentável da ONU.
