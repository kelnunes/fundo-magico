document.addEventListener("DOMContentLoaded", function () {
  console.log("O DOM foi carregado!");

  function setLoading(isLoading) {
    const buttonSpan = document.querySelector(".btn-magic span");
    if (isLoading) {
      buttonSpan.innerHTML = "Gerando Background...";
    } else {
      buttonSpan.innerHTML = "Gerar Background Mágico";
    }
  }

  function applyGeneratedPreview(html, css) {
    const preview = document.getElementById("preview-section");

    //Exibe o card de preview, que estava oculto inicialmente. Para isso, use a propriedade style.display do elemento HTML do card de preview.
    preview.style.display = "block";

    //Interpreta a string como markup e renderiza o preview do background mágico gerado. Para isso, use a propriedade innerHTML do elemento HTML onde o preview será exibido.
    preview.innerHTML = html;

    //Estilos da geração anterior ficam em um <style id = "dynamic-style">, então antes de aplicar os novos estilos, remova o elemento <style> anterior (se existir) e crie um novo elemento <style> para não empilhar os estilos css.
    const previousStyle = document.getElementById("dynamic-style");
    if (previousStyle) previousStyle.remove();
    if (css) {
      //Novo bloco de estilo no <head> do documento para aplicar os estilos CSS do background mágico gerado na página inteira (incluindo o preview).
      const styleElement = document.createElement("style");
      styleElement.id = "dynamic-style"; //mesmo id para facilitar a remoção na próxima geração.
      styleElement.textContent = css;
      document.head.appendChild(styleElement);
    }
  }

  //Passo 1: No JS, pegar o evento de submit do formulário e impedir o comportamento padrão de recarregar a página.
  const form = document.querySelector(".form-group");
  const textarea = document.getElementById("description");

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    console.log("Formulário enviado!");

    //Passo 2: Pegar o valor digitado pelo usuário no textarea e exibir no console.
    const description = textarea.value.trim();
    console.log(description);

    if (!description) {
      return;
    }

    //Passo 3: Exibir indicador de carregamento enquanto  requisição está sendo processada.
    setLoading(true);

    //Passo 4: Fazer uma requisição HTTP (POST) para a API do N8N, enviando a descrição do usuário como parte do corpo da requisição em formato JSON.
    try {
      const response = await fetch(
        "https://kelnunes.app.n8n.cloud/webhook/e94573c0-313e-46bf-b46b-d1431b38ebe8",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ description }),
        },
      );

      //Passo 5: Receber a resposta da API no n8n (esperando um JSON com o código HTML/CSS do background) e exibir no console.
      const data = await response.json();
      const htmlCode = document.getElementById("html-code");
      const cssCode = document.getElementById("css-code");

      htmlCode.textContent = data.html || "";
      cssCode.textContent = data.css || "";

      applyGeneratedPreview(data.html, data.css);
    } catch (error) {
      console.error("Erro ao gerar fundo:", error);
      htmlCode.textContent = "Erro ao gerar fundo mágico. Tente novamente.";
      cssCode.textContent = "Erro ao gerar fundo mágico. Tente novamente.";
      preview.innerHTML = "";
    } finally {
      setLoading(false);
    }
  });
});
