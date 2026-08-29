"use client";
import { useState, useEffect } from 'react';
import en from '../messages/en.json';

export default function useMessages(locale) {
  const [messages, setMessages] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadMessages() {
      try {
        // Chargement dynamique des messages
        const messageModule = await import(`../messages/${locale}.json`);
        // const messageModule = await import(`../messages/en.json`);
        setMessages(messageModule.default);
      } catch (error) {
        console.error(`Failed to load messages for locale: ${locale}`, error);
      } finally {
        setIsLoading(false);
      }
    }

    loadMessages();
  }, [locale]);

  return { messages, isLoading };
}