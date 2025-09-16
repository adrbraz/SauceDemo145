// 1 - Referência e bibliotecas
// Declara um objeto chamado test vindo da biblioteca Playwrigth
const { test, expect } = require('@playwright/test')

// 2 - Classe ou Funções ou Métódos
// Um script pode executar de forma:
// - Sincrona: Simultâneo. Ex.: ligação de voz
// - Assincrona: Separados. Ex.: mensagem de texto no WhatsApp
test('Realizar o fluxo de compra da mochila', async ({page}) => {
    await page.goto('https://www.saucedemo.com') // abre o browser no site alvo
    await expect(page).toHaveURL('https://www.saucedemo.com')            // verifica se está na página raiz
    const botao_login = page.locator('#login-button')
    await expect(botao_login).toHaveText('Login') // verifica elemento escrito Login

    // realizar o Login
    await page.fill('[name="user-name"]', 'standard_user') //PELO NAME
    await page.fill('[placeholder="Password"]', 'secret_sauce') // PELO CSS SELECTOR

    await botao_login.click()

    //Página de inventário/Produtoss
    // Verificar se está na página certa
    await expect(page).toHaveURL(/.*inventory/)
    let tituloSecao = '.title' //cssSelector -> Modificamos de const para let para posibilitar mudar o valor
    await expect (page.locator(tituloSecao)).toHaveText('Products') 

    const btnAdicionar = 'xpath=/html/body/div/div/div/div[2]/div/div/div/div[1]/div[2]/div[2]/button'
    await page.locator(btnAdicionar).click()

    const icoQuantidade = '#shopping_cart_container > a'
    await expect(page.locator(icoQuantidade)).toHaveText('1')

    //Clicar no ícone do carrinho (n 1)

    await page.locator(icoQuantidade).click()

    await expect(page).toHaveURL(/.*cart/)
    await expect (page.locator(tituloSecao)).toHaveText('Your Cart') 

    //Verificar dados funcionais
    await expect(page.locator('.cart_quantity')).toHaveText('1')
    await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack')
    await expect(page.locator('.inventory_item_price')).toHaveText('$29.99')


    // Espera de 4 segundos
    await page.waitForTimeout(1000) // mal visto

    


}) // final do teste
