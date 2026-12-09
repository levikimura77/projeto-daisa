# projeto-daisa

Site institucional da **Daisa Congelados Saudáveis**, de Candeias, em Jaboatão dos Guararapes – PE. O site apresenta a empresa, mostra o cardápio e facilita o acesso ao iFood para pedidos e ao WhatsApp para atendimento.

## Como funciona

- Na abertura, um carrossel mostra as fotos e os nomes dos itens disponíveis no cardápio.
- O cardápio organiza os produtos por categoria. Cada item exibe sua foto e seu preço e leva à página correspondente no iFood.
- O botão **Falar no WhatsApp** abre a conversa com uma mensagem de pedido já preenchida. O cliente pode editar o texto antes de enviar.
- O layout se adapta a celulares e computadores. As animações respeitam a preferência do sistema por movimento reduzido.

Os pedidos e pagamentos são feitos no iFood. Os valores e a disponibilidade podem mudar, então consulte a loja antes de pedir.

## Como abrir o projeto

O site usa **HTML, CSS e JavaScript**. Não é necessário instalar dependências nem executar um comando de build.

Você pode abrir o arquivo `index.html` no navegador. Para usar um servidor local, abra o terminal na pasta do projeto e execute o comando abaixo. Essa opção requer Python 3.

```bash
python -m http.server 8000
```

Em seguida, acesse [http://localhost:8000](http://localhost:8000).

## Estrutura do projeto

| Arquivo ou pasta | Função |
| --- | --- |
| [`index.html`](index.html) | Estrutura da página e textos institucionais. |
| [`style.css`](style.css) | Estilos, layout responsivo e animações. |
| [`catalogo.js`](catalogo.js) | Categorias, produtos, preços, fotos, identificadores do iFood e links de contato. |
| [`site.js`](site.js) | Montagem do cardápio, configuração dos links e navegação entre seções. |
| [`carrossel.js`](carrossel.js) | Troca automática das fotos e dos nomes na abertura. |
| [`assets/`](assets/) | Imagens dos produtos, logotipos e fontes usadas no site. |

## Como atualizar o cardápio

1. Abra [`catalogo.js`](catalogo.js) e localize a categoria do produto.
2. Atualize o nome, o preço, o identificador do item no iFood (`ifoodId`) e os dados da foto, conforme necessário. Use ponto para os decimais no código, por exemplo `21.99`.
3. Se adicionar uma foto, salve o arquivo em `assets/ifood/` e atualize o caminho, o texto alternativo e as dimensões no campo `photo`.
4. Recarregue o site e confira o produto no cardápio e no carrossel.

O carrossel usa os mesmos dados do cardápio. Quando um produto disponível tem uma foto cadastrada, ele entra automaticamente na rotação.

Para alterar o telefone, a mensagem inicial do WhatsApp ou os links das redes sociais, edite os campos `phone` e `links` em [`catalogo.js`](catalogo.js).

## Imagens

As fotos dos produtos foram obtidas no cardápio da Daisa no iFood. A foto da seção **Quem somos** foi publicada pela Daisa em sua página oficial no Facebook.