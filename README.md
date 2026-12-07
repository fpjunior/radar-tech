# Radar Tech

Aplicação React + Vite preparada para publicação na Vercel.

## Rodar localmente

Requer Node.js 18 ou superior.

```bash
npm install
npm run dev
```

## Gerar build

```bash
npm run build
npm run preview
```

## Publicar na Vercel

1. Crie um repositório no GitHub e envie todos os arquivos deste projeto.
2. Acesse https://vercel.com/new e importe o repositório.
3. A Vercel deve detectar Vite automaticamente.
4. Confirme:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
5. Clique em Deploy.

## Escopo desta versão

- Interface responsiva para desktop e celular.
- Filtros por região e área.
- Busca textual de oportunidades.
- Salvar e remover oportunidades (persistência local no navegador).
- Edição visual do perfil profissional.

## Importante

As oportunidades são trilhas ilustrativas para monitoramento, não editais abertos ou concursos confirmados. A aplicação ainda não consulta fontes oficiais, não analisa PDFs e não possui banco de dados ou autenticação.
