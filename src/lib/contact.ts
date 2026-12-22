/** Endereço legível de um contato: sem "mailto:" nem "https://www.". */
export const contactAddress = (url: string) => url.replace(/^(mailto:|https?:\/\/(www\.)?)/, "");
