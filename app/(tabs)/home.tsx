import React, { useState } from 'react';
import { Text, View, StyleSheet, TextInput, Dimensions, ScrollView, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;

interface Message {
  id: string;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

export default function Index() {
  const [text, setText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [inChatMode, setInChatMode] = useState(false);

  const handleSendMessage = () => {
    if (text.trim() === '') return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      isUser: true,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setText('');

    // Simulate AI response after a short delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: `That's a great question! Based on your interest in "${userMessage.text}", I'd recommend checking out some similar movies. Would you like specific genre recommendations or suggestions?`,
        isUser: false,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 500);
  };

  const handleStartChat = () => {
    if (text.trim() !== '') {
      setInChatMode(true);
      handleSendMessage();
    }
  };

  const exitChatMode = () => {
    setInChatMode(false);
    setMessages([]);
    setText('');
  };

  if (inChatMode) {
    return (
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.chatContainer}
      >
        <View style={styles.chatHeader}>
          <Pressable onPress={exitChatMode}>
            <Ionicons name="chevron-back" size={32} color="#1a4214" />
          </Pressable>
          <View style={styles.chatHeaderTitleContainer}>
            <Text style={styles.chatHeaderNext}>Next</Text>
            <Text style={styles.chatHeaderFlix}>Flix</Text>
          </View>
          <View style={{ width: 32 }} />
        </View>

        <ScrollView 
          style={styles.messagesContainer}
          contentContainerStyle={{ paddingVertical: 10 }}
        >
          {messages.map((message) => (
            <View 
              key={message.id}
              style={[
                styles.messageBubble,
                message.isUser ? styles.userMessage : styles.aiMessage
              ]}
            >
              <Text style={[
                styles.messageText,
                message.isUser ? styles.userMessageText : styles.aiMessageText
              ]}>
                {message.text}
              </Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.chatInput}
            onChangeText={setText}
            value={text}
            placeholder="Type your message..."
            placeholderTextColor="#999"
            multiline
          />
          <Pressable 
            style={styles.sendButton}
            onPress={handleSendMessage}
          >
            <Ionicons name="send" size={24} color="#c39e09" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.next}>Next</Text>
        <Text style={styles.flix}>Flix</Text>
      </View>

      <View style={styles.content}>
        <TextInput
          style={styles.textbox}
          onChangeText={setText}
          onSubmitEditing={handleStartChat}
          value={text}
          placeholder="Enter prompt here"
          placeholderTextColor="#1a4214"
        />

        <Text style={styles.canned}>Give me 5 movies similar to...</Text>
        <View style={styles.lineStyle} />
        <Text style={styles.canned}>Give me 3 shows like...</Text>
        <View style={styles.lineStyle} />
        <Text style={styles.canned}>Suggest movies based on...</Text>

      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    paddingTop: 100,
    backgroundColor: "#4e5e4f"
  },
  chatContainer: {
    flex: 1,
    backgroundColor: "#4e5e4f",
  },
  chatHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 12,
    backgroundColor: "#4e5e4f",
    borderBottomWidth: 1,
    borderBottomColor: "#557f50",
  },
  chatHeaderTitleContainer: {
    flexDirection: "row",
  },
  chatHeaderNext: {
    fontSize: 24,
    fontWeight: "600",
    color: "#1a4214",
  },
  chatHeaderFlix: {
    fontSize: 24,
    fontWeight: "600",
    color: "#c39e09",
  },
  messagesContainer: {
    flex: 1,
    paddingHorizontal: 12,
  },
  messageBubble: {
    marginVertical: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
    maxWidth: "80%",
  },
  userMessage: {
    alignSelf: "flex-end",
    backgroundColor: "#c3ecbf",
    borderBottomRightRadius: 4,
  },
  aiMessage: {
    alignSelf: "flex-start",
    backgroundColor: "#557f50",
    borderBottomLeftRadius: 4,
  },
  messageText: {
    fontSize: 14,
    lineHeight: 20,
  },
  userMessageText: {
    color: "#1a4214",
    fontWeight: "500",
  },
  aiMessageText: {
    color: "#d3ffcf",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 12,
    paddingVertical: 12,
    backgroundColor: "#4e5e4f",
    borderTopWidth: 1,
    borderTopColor: "#557f50",
    gap: 8,
  },
  chatInput: {
    flex: 1,
    backgroundColor: "#c3ecbf",
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    maxHeight: 100,
    color: "#1a4214",
  },
  sendButton: {
    padding: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  header: {
    flexDirection: "row",
    justifyContent: "flex-start",
    alignItems: "center",
    marginBottom: 20
  },
  content: {
    flexDirection: "column",
    alignItems: "center",
  },
  next: {
    fontSize: 60,
    fontWeight: "bold",
    color: "#1a4214"
  },
  flix: {
    fontSize: 60,
    fontWeight: "bold",
    color: "#c39e09"
  },
  textbox: {
    marginTop: 80,
    margin: 20,
    padding: 10,
    width: screenWidth * 0.9,
    height: 60,
    backgroundColor: "#c3ecbf",
    borderRadius: 50,
    color: "#1a4214",
  },
  canned: {
    marginTop: 5,
    fontSize: 16,
    fontWeight: "500",
    color: "#c39e09",
  },
    lineStyle:{
      height: 1,
      width: screenWidth * 0.8,
      marginTop: 5,
      borderBottomWidth: 1,
      borderColor:'#c39e09',
  },
});
