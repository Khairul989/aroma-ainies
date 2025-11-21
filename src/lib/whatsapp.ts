export function generateWhatsAppLink(
    phoneNumber: string,
    message: string
): string {
    const encodedMessage = encodeURIComponent(message)
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`
}

export function generateProductOrderMessage(
    productName: string,
    productPrice: number,
    productUrl: string
): string {
    return `Hi! I'm interested in ordering:\n\n*${productName}*\nPrice: RM ${productPrice}\n\nProduct Link: ${productUrl}\n\nCould you please provide more details?`
}
