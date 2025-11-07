//@ts-nocheck
import { useState, useEffect, useRef, useCallback } from "react";
import { ScrollArea, Card, Button, Spinner, Inset, TextField, Checkbox, Flex } from "@radix-ui/themes";
import { LiveProvider, LiveEditor, LiveError, LivePreview } from "react-live";

import { useAppContext } from "../utils/AppContext";
import PromptBox from "./PromptBox";
import Dexie from "dexie";


// import { db } from "../App";

const InputField = (props) => {
  return <TextField.Root {...props} />
}

function removeWrapper(str) {
  const lines = str.split('\n');
  // console.log(lines)
  if (lines[0].includes('jsx')) {

    lines.shift();
    lines.pop();
  }
  return lines.join('\n');
}

function CardComponent({
  id, 
  value,
  componentCode,
  setComponentCode,
  updateUI,
  showEditor,
  fetchingCard, 
  setFetchingCard,
  fetching,
  fetchingTab,


  activeTab, 
  updateCard
}) {

  const [emptyPrompt, setEmptyPrompt] = useState('');
  const [comp_code, setCompCode] = useState(componentCode);
  const [loading, setLoading] = useState(false);
  const { theme } = useAppContext();

  const handleChange = (e) => {
    setEmptyPrompt(e.target.value);
  };

  const saveCode = () => {
    // db.spaces.update(activeTab, { component: componentCode });
  };

  const updateCompUI = async ({prompt} : {prompt : string}) => {
    console.log('🚀 updateCompUI called with:', { prompt, cardId: id });

    const msg_prompt = prompt

    if (msg_prompt === '') {
      console.log('⚠️ Empty prompt provided, aborting request');
      return;
    }

    console.log('📝 Setting fetching state for card:', id);
    setFetchingCard(id);

    const messages = [
      {
        "role": "user",
        "content": [
          {
            "type": "text",
            "text": "hi"
          }
        ]
      },
      {
        "role": "assistant",
        "content": [
          {
            "type": "text",
            "text": componentCode ? componentCode : "<></>"
          }
        ],
      },
      {
        "role": "user",
        "content": [
          {
            "type": "text",
            "text": msg_prompt
          }
        ]
      },
    ]

    console.log('📤 Prepared messages for API:', { messages });

    const base_url = import.meta.env.VITE_SERVER_URL || 'https://api.spaces.fun'
    const full_url = `${base_url}/generate`;
    
    console.log('🌐 Making request to:', full_url);
    console.log('🔧 Environment variables:', {
      VITE_SERVER_URL: import.meta.env.VITE_SERVER_URL,
      NODE_ENV: import.meta.env.NODE_ENV,
      MODE: import.meta.env.MODE
    });

    const requestOptions = {
      method: "POST",
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ messages })
    };

    console.log('📋 Request options:', requestOptions);

    try {
      console.log('⏳ Starting fetch request...');
      const response = await fetch(full_url, requestOptions);
      
      console.log('📥 Response received:', {
        status: response.status,
        statusText: response.statusText,
        ok: response.ok,
        headers: Object.fromEntries(response.headers.entries()),
        url: response.url,
        type: response.type,
        redirected: response.redirected
      });

      if (!response.ok) {
        console.error('❌ Response not OK:', {
          status: response.status,
          statusText: response.statusText,
          headers: Object.fromEntries(response.headers.entries())
        });
        
        // Try to get error text from response
        let errorText = '';
        try {
          errorText = await response.text();
          console.error('📄 Error response body:', errorText);
        } catch (textError) {
          console.error('❌ Could not read error response body:', textError);
        }
        
        throw new Error(`HTTP ${response.status}: ${response.statusText}${errorText ? ` - ${errorText}` : ''}`);
      }

      console.log('✅ Response OK, parsing JSON...');
      const resp = await response.json();
      console.log('📊 Parsed response:', resp);

      if (resp && resp.resp) {
        console.log('✨ Valid response received, processing component code...');
        console.log('🔍 Raw component from API:', resp.resp.content[0].text);
        
        const comp = removeWrapper(resp.resp.content[0].text);
        console.log('🧹 Cleaned component code:', comp);
        
        setCompCode(comp);

        const currentCard = value;
        const updatedCard = { ...currentCard, component_code: comp }
        console.log('💾 Updating card:', { cardId: id, updatedCard });

        updateCard(id, updatedCard)
        console.log('✅ Card updated successfully');
      } else {
        console.error('❌ Invalid response structure:', resp);
        console.error('Expected resp.resp to exist, but got:', typeof resp?.resp);
      }

    } catch (error) {
      console.error('💥 Fetch error occurred:', error);
      console.error('🔍 Error details:', {
        name: error.name,
        message: error.message,
        stack: error.stack,
        cause: error.cause
      });
      
      // Check if it's a CORS error
      if (error.message.includes('Failed to fetch') || error.message.includes('CORS')) {
        console.error('🚫 CORS Error detected! This usually means:');
        console.error('   1. The server is not running');
        console.error('   2. The server is not configured to allow requests from this origin');
        console.error('   3. The URL is incorrect');
        console.error('   Current origin:', window.location.origin);
        console.error('   Target URL:', full_url);
      }
      
      // Re-throw the error so it can be handled by calling code if needed
      throw error;
    } finally {
      console.log('🏁 Cleaning up: resetting fetching state');
      setFetchingCard('');
      setEmptyPrompt('');
    }
  }


  return (
    <LiveProvider code={comp_code}
      //  noInline={true}
      // transformCode={(code) => {
      //   return code;
      // }}
      scope={{
        useState, useEffect, Dexie, useRef, useCallback,
        Button, Card, InputField, Checkbox, Flex
      }}>

      <Card variant="classic" className=" flex-1 flex flex-col items-center pt-14" key={id}>

        {(componentCode != '<></>' && fetching === false) &&
          <div className="absolute top-0 w-full p-1 flex flex-row justify-center bg-slate-800 bg-opacity-30 ">
            <PromptBox updateUI={updateCompUI} fetching={fetching} />
          </div>
        }

        <LiveError />

        <div className={`w-full flex-1 max-w-lg ${theme.appearance == "dark" ? "text-white" : "text-black"}`}>
          <ScrollArea className="flex-1 w-full " style={{ height: 'calc(100vh - 200px)' }}>
            <LivePreview />
          </ScrollArea>
        </div>


        {(fetchingCard == id) &&
          <div className="w-full h-full absolute bg-slate-800 bg-opacity-10 top-0 backdrop-blur-sm  flex justify-center">
            <Spinner size={"3"} className={`mt-10 ${theme.appearance == "dark" ? "text-white" : "text-black"}`} />
          </div>}


      </Card>

      {/* {showEditor && */}
        {/* <Card className="min-w-[64px] max-w-lg ml-2 font-mono">
          <Inset>
            <ScrollArea style={{ height: '750px' }}>
              <Button onClick={saveCode} className="absolute right-2 top-2 font-mono" variant="outline" highContrast={true}> save </Button>

              <LiveEditor  onChange={(e) => setComponentCode(e)} />
            </ScrollArea>
          </Inset>
        </Card> */}
        {/* } */}

    </LiveProvider>

  );
}

export default CardComponent;