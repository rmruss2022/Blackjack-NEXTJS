import { useCallback } from "react";
import { DrawnCard } from "./types/deckOfCardsTypes";


export const getDrawnCard = useCallback((cardNumber: number): DrawnCard => {

        // Define the suits and face cards
        const suits = ['CLUBS', 'DIAMONDS', 'SPADES', 'HEARTS'];
        const suitsShort = ['C', 'D', 'S', 'H'];
        const faceCards = ['0', 'K', 'Q', 'J'];
    
        // Validate the card number
        if (cardNumber < 1 || cardNumber > 11) {
            console.log(`Card number must be between 1 and 11. Received: ${cardNumber}.`);
            return {} as DrawnCard
        }   
    
    
        let cardValue: string;
        let cardValueShort: string;
        if (cardNumber === 1 || cardNumber === 11) {
            cardValue = 'ACE';
            cardValueShort = 'A';
        } else if (cardNumber === 10) {
            // Randomly select between King, Queen, Jack, or 10
            const randomIndex = Math.floor(Math.random() * faceCards.length);
            cardValueShort = faceCards[randomIndex];
            cardValue = '10'
        } else {
            cardValue = cardValueShort = cardNumber.toString();
        }
    
        // Randomly select a suit
        const suitIndex = Math.floor(Math.random() * suits.length);
        const suit = suits[suitIndex];
        const suitShort = suitsShort[suitIndex];
    
        // Construct the image URL
        const imageUrl = `https://deckofcardsapi.com/static/img/${cardValueShort}${suitShort}.png`;
        // console.log('card umber in getdrawncard', cardNumber, cardValue, cardValueShort, imageUrl)

        // Construct the DrawnCard object
        const drawnCard: DrawnCard = {
            code: '', // Left blank as requested
            image: imageUrl,
            images: {
                svg: '', // Left blank as requested
                png: '', // Left blank as requested
            },
            value: cardValue,
            suit: suit,
        };
    
        return drawnCard;
    }, [])
    
