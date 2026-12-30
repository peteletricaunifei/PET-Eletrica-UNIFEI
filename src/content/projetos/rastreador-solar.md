---
titulo: Rastreador Solar de Duplo Eixo
nomeCurto: Rastreador Solar
resumo: Um protótipo que faz placas solares acompanharem o sol.
frentes: [pesquisa]
imagem: ../../assets/fotos/rastreador-solar.jpg
imagemAlt: Fileiras de placas solares montadas em rastreadores que giram para acompanhar o sol
situacao: andamento
ano: 2027
cargaHoraria: 300
ordem: 4
destaque: true
---

## Por que este projeto

A demanda por energia cresce e as fontes renováveis ganham espaço. Uma forma conhecida de gerar mais energia com a mesma placa é fazê-la seguir o sol nos planos horizontal e vertical, com um **rastreador de duplo eixo**. O sistema deste projeto é híbrido: junta sensores de luz (LDR, um resistor que muda com a claridade) e a posição por GPS.

O prédio do **QMAP**, do Instituto de Sistemas Elétricos e Energia (ISEE) da UNIFEI, oferece a estrutura: **9 placas e 1 inversor** disponíveis para o projeto, além do apoio de professores e servidores. Itajubá recebe, em média, cerca de 1.500 kWh/m² de irradiação solar por ano.

## O que o projeto prevê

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
