// @ts-nocheck
import { useState, useEffect, useMemo, useRef, useCallback} from "react";
import Dexie from "dexie";
import { useLiveQuery } from "dexie-react-hooks"
import { motion } from "framer-motion"
import { Resizable } from 're-resizable';
import {
  Card, Flex, Button, TextField,
  Checkbox, IconButton, TextArea,
  Inset, Switch, Popover, SegmentedControl,
} from "@radix-ui/themes";
import { ComputerDesktopIcon, SparklesIcon, MoonIcon, SunIcon, XMarkIcon, PlusIcon, CameraIcon, MicrophoneIcon, PaperAirplaneIcon, ChatBubbleLeftIcon, SwatchIcon, CodeBracketIcon, DocumentTextIcon, PhotoIcon } from "@heroicons/react/24/outline";

import { useAppContext } from "./utils/AppContext";

import LoginButton from "@/components/LoginButton";
import DesignToolbar from "@/components/DesignToolbar";
import CreatePromptPage from "@/components/CreatePromptPage";
import Feedback from "@/components/Feedback";
import { TabButton } from "./components/TabButton";
import CardComponent from "@/components/CardComponent";

// import { Tldraw } from 'tldraw'
// import 'tldraw/tldraw.css'

const invite_codes = ['gtfol', 'YCS24', 'ycs24', 'aiux']
const VERSION = '0.28'

const VERSION_UPDATES = { 
  '0.28': { 
    type: 'auto',
  }
}

// Function to generate a random emoji
const getRandomEmoji = () => {
  const emojis = ['🎨', '🚀', '✨', '💡', '🌟', '🎯', '🔥', '💻', '📝', '🎪', '🌈', '⚡', '🎭', '🎬', '🎮', '📚', '🔮', '🎵', '🎸', '🎤', '🏆', '🎁', '🎊', '🎉', '🎈', '🎀', '🦄', '🐉', '🦋', '🌙', '⭐', '☀️', '🌊', '🌴', '🌸', '🌺', '🌻', '🌷', '🌹', '🌵', '🍀', '🌿', '🍄', '🌲', '🌳', '🌾', '🍁', '🍂', '🍃', '🍇', '🍈', '🍉', '🍊', '🍋', '🍌', '🍍', '🍎', '🍏', '🍐', '🍑', '🍒', '🍓', '🥝', '🍅', '🥥', '🥑', '🥦', '🥬', '🥭', '🥯', '🥐', '🥒', '🥓', '🥔', '🥕', '🥖', '🥗', '🥘', '🥙', '🥚', '🥛', '🥜', '🥞', '🥟', '🥠', '🥡', '🥢', '🥣', '🥤', '🥧', '🥨', '🥩', '🥪', '🥫', '🥰', '🥳', '🦀', '🦁', '🦂', '🦃', '🦄', '🦅', '🦆', '🦇', '🦈', '🦉', '🦊', '🦋', '🦌', '🦍', '🦎', '🦏', '🦐', '🦑', '🦒', '🦓', '🦔', '🦕', '🦖', '🦗', '🦘', '🦙', '🦚', '🦛', '🦜', '🦝', '🦞', '🦟', '🦡', '🦢', '🧀', '🧁', '🧂', '🧃', '🧄', '🧅', '🧆', '🧇', '🧈', '🧉', '🧊', '🧋', '🧍', '🧎', '🧏', '🧐', '🧑', '🧒', '🧓', '🧔', '🧕', '🧖', '🧗', '🧘', '🧙', '🧚', '🧛', '🧜', '🧝', '🧞', '🧟', '🧠', '🧡', '🧢', '🧣', '🧤', '🧥', '🧦', '🧧', '🧨', '🧩', '🧪', '🧫', '🧬', '🧭', '🧮', '🧯', '🧰', '🧱', '🧲', '🧳', '🧴', '🧵', '🧶', '🧷', '🧸', '🧹', '🧺', '🧻', '🧼', '🧽', '🧾', '🧿', '🪀', '🪁', '🪂', '🪃', '🪄', '🪅', '🪆', '🪇', '🪈', '🪉', '🪊', '🪐', '🪑', '🪒', '🪓', '🪔', '🪕', '🪖', '🪗', '🪘', '🪙', '🪚', '🪛', '🪜', '🪝', '🪞', '🪟', '🪠', '🪡', '🪢', '🪣', '🪤', '🪥', '🪦', '🪧', '🪨', '🪩', '🪪', '🪫', '🪬', '🪭', '🪮', '🪯', '🪰', '🪱', '🪲', '🪳', '🪴', '🪵', '🪶', '🪷', '🪸', '🪹', '🪺', '🪻', '🪼', '🪽', '🪾', '🪿', '🫀', '🫁', '🫂', '🫃', '🫄', '🫅', '🫆', '🫇', '🫈', '🫉', '🫊', '🫋', '🫌', '🫍', '🫎', '🫏', '🫐', '🫑', '🫒', '🫓', '🫔', '🫕', '🫖', '🫗', '🫘', '🫙', '🫚', '🫛', '🫜', '🫝', '🫞', '🫟', '🫠', '🫡', '🫢', '🫣', '🫤', '🫥', '🫦', '🫧', '🫨', '🫩', '🫪', '🫫', '🫬', '🫭', '🫮', '🫯', '🫰', '🫱', '🫲', '🫳', '🫴', '🫵', '🫶', '🫷', '🫸', '🫹', '🫺', '🫻', '🫼', '🫽', '🫾', '🫿'];
  return emojis[Math.floor(Math.random() * emojis.length)];
}

// Function to get a consistent emoji for a space ID (for spaces without stored icons)
const getEmojiForSpace = (spaceId) => {
  const emojis = ['🎨', '🚀', '✨', '💡', '🌟', '🎯', '🔥', '💻', '📝', '🎪', '🌈', '⚡', '🎭', '🎬', '🎮', '📚', '🔮', '🎵', '🎸', '🎤', '🏆', '🎁', '🎊', '🎉', '🎈', '🎀', '🦄', '🐉', '🦋', '🌙', '⭐', '☀️', '🌊', '🌴', '🌸', '🌺', '🌻', '🌷', '🌹', '🌵', '🍀', '🌿', '🍄', '🌲', '🌳', '🌾', '🍁', '🍂', '🍃', '🍇', '🍈', '🍉', '🍊', '🍋', '🍌', '🍍', '🍎', '🍏', '🍐', '🍑', '🍒', '🍓', '🥝', '🍅', '🥥', '🥑', '🥦', '🥬', '🥭', '🥯', '🥐', '🥒', '🥓', '🥔', '🥕', '🥖', '🥗', '🥘', '🥙', '🥚', '🥛', '🥜', '🥞', '🥟', '🥠', '🥡', '🥢', '🥣', '🥤', '🥧', '🥨', '🥩', '🥪', '🥫', '🥰', '🥳', '🦀', '🦁', '🦂', '🦃', '🦄', '🦅', '🦆', '🦇', '🦈', '🦉', '🦊', '🦋', '🦌', '🦍', '🦎', '🦏', '🦐', '🦑', '🦒', '🦓', '🦔', '🦕', '🦖', '🦗', '🦘', '🦙', '🦚', '🦛', '🦜', '🦝', '🦞', '🦟', '🦡', '🦢', '🧀', '🧁', '🧂', '🧃', '🧄', '🧅', '🧆', '🧇', '🧈', '🧉', '🧊', '🧋', '🧍', '🧎', '🧏', '🧐', '🧑', '🧒', '🧓', '🧔', '🧕', '🧖', '🧗', '🧘', '🧙', '🧚', '🧛', '🧜', '🧝', '🧞', '🧟', '🧠', '🧡', '🧢', '🧣', '🧤', '🧥', '🧦', '🧧', '🧨', '🧩', '🧪', '🧫', '🧬', '🧭', '🧮', '🧯', '🧰', '🧱', '🧲', '🧳', '🧴', '🧵', '🧶', '🧷', '🧸', '🧹', '🧺', '🧻', '🧼', '🧽', '🧾', '🧿', '🪀', '🪁', '🪂', '🪃', '🪄', '🪅', '🪆', '🪇', '🪈', '🪉', '🪊', '🪐', '🪑', '🪒', '🪓', '🪔', '🪕', '🪖', '🪗', '🪘', '🪙', '🪚', '🪛', '🪜', '🪝', '🪞', '🪟', '🪠', '🪡', '🪢', '🪣', '🪤', '🪥', '🪦', '🪧', '🪨', '🪩', '🪪', '🪫', '🪬', '🪭', '🪮', '🪯', '🪰', '🪱', '🪲', '🪳', '🪴', '🪵', '🪶', '🪷', '🪸', '🪹', '🪺', '🪻', '🪼', '🪽', '🪾', '🪿', '🫀', '🫁', '🫂', '🫃', '🫄', '🫅', '🫆', '🫇', '🫈', '🫉', '🫊', '🫋', '🫌', '🫍', '🫎', '🫏', '🫐', '🫑', '🫒', '🫓', '🫔', '🫕', '🫖', '🫗', '🫘', '🫙', '🫚', '🫛', '🫜', '🫝', '🫞', '🫟', '🫠', '🫡', '🫢', '🫣', '🫤', '🫥', '🫦', '🫧', '🫨', '🫩', '🫪', '🫫', '🫬', '🫭', '🫮', '🫯', '🫰', '🫱', '🫲', '🫳', '🫴', '🫵', '🫶', '🫷', '🫸', '🫹', '🫺', '🫻', '🫼', '🫽', '🫾', '🫿'];
  // Simple hash function to get consistent emoji for a space ID
  let hash = 0;
  const idString = String(spaceId);
  for (let i = 0; i < idString.length; i++) {
    hash = ((hash << 5) - hash) + idString.charCodeAt(i);
    hash = hash & hash; // Convert to 32bit integer
  }
  return emojis[Math.abs(hash) % emojis.length];
}

const DEV = ({ children }) => {
  if (import.meta.env.DEV) {
    return children
  }
  return <></>
}

export const db = new Dexie('space');
db.version(1).stores({
  spaces: '++id', // Primary key and indexed props,
  space_data: '++id'
});


const SingleCard = ({id, value, deleteCard, activeTab, updateCard, fetchingCard, setFetchingCard }) => {

  if (value.type == 'component') {
    return (
      <CardComponent
        key={id}
        id={id}
        value={value}
        showEditor={false}
        updateCard={updateCard}
        fetchingCard={fetchingCard}
        setFetchingCard={setFetchingCard}
        componentCode={value.component_code}

        
        fetching={false}
        isDark={true}
        updateUI={() => { }}
        setComponentCode={() => { }}
        fetchingTab={''}
        activeTab={activeTab}
      />
    )
  }

  if (value.type == 'text') {
    return (
      <Card className=" bg-slate-900 p-0">

        <div className="w-full p-1 px-2 flex flex-row justify-between items-center bg-slate-600 bg-opacity-30 ">
          <p className="text-white">{value.title}</p>
          <IconButton className=" rounded-full w-5 h-5 opacity-30 hover:opacity-100" color="red" variant="soft" onClick={() => deleteCard(id)} > <XMarkIcon width={18} /> </IconButton>
        </div>
        <div className="p-2">

          <textarea className="w-full h-64 bg-slate-800 bg-opacity-0 text-white outline-none" placeholder="type anything..." />
        </div>
      </Card>
    )
  }

  return (
    <Card className=" bg-slate-900 rounded-md p-4">

      <p>oopsy. 404 not found.</p>
      {/* <input className="w-full bg-slate-800 bg-opacity-0 text-white outline-none" placeholder="type anything..." />

      <Button >create app</Button>

      <Button >empty page</Button>
      <Button onClick={() => deleteCard(id)} >delete</Button> */}

    </Card>
  )
}



function Home() {
  const { theme, setTheme } = useAppContext()
  const spaces = useLiveQuery(() => db.spaces.toArray(), []);
  const [activeTab, setActiveTab] = useState(db.spaces[0]?.id);
  const [fetching, setFetching] = useState(false);

  const [fetchingTab, setFetchingTab] = useState('')
  const [fetchingCard, setFetchingCard] = useState('')

  const [showEditor, setShowEditor] = useState(false);
  const [componentCode, setComponentCode] = useState('<></>');

  const [showChat, setShowChat] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showPanel, setShowPanel] = useState(true);
  const [isDesignMode, setIsDesignMode] = useState(false); // false = chat, true = design
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [designMode, setDesignMode] = useState(theme.appearance || "dark");

  const sendChatMessage = async () => {
    if (chatInput.trim() === '' || isChatLoading) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user' as const,
      content: chatInput.trim(),
      timestamp: new Date()
    };

    setChatMessages(prev => [...prev, userMessage]);
    const currentInput = chatInput.trim();
    setChatInput('');
    setIsChatLoading(true);

    try {
      // Convert chat messages to API format
      const updatedMessages = [...chatMessages, userMessage];
      const apiMessages = updatedMessages.map(msg => ({
        role: msg.type === 'user' ? 'user' : 'assistant',
        content: [{
          type: 'text',
          text: msg.content
        }]
      }));

      const base_url = import.meta.env.VITE_SERVER_URL || 'https://api.spaces.fun';
      const response = await fetch(`${base_url}/ask`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: apiMessages })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const resp = await response.json();
      console.log('API Response:', resp);

      if (resp.resp && resp.resp.content && resp.resp.content[0]) {
        const assistantMessage = {
          id: Date.now() + 1,
          type: 'assistant' as const,
          content: resp.resp.content[0].text,
          timestamp: new Date()
        };
        setChatMessages(prev => [...prev, assistantMessage]);
      } else {
        console.error('Unexpected response format:', resp);
        // Add error message to chat
        const errorMessage = {
          id: Date.now() + 1,
          type: 'assistant' as const,
          content: 'Sorry, I encountered an error. Please try again.',
          timestamp: new Date()
        };
        setChatMessages(prev => [...prev, errorMessage]);
      }
    } catch (error) {
      console.error('Error calling API:', error);
      // Add error message to chat
      const errorMessage = {
        id: Date.now() + 1,
        type: 'assistant' as const,
        content: 'Sorry, I couldn\'t connect to the server. Please try again.',
        timestamp: new Date()
      };
      setChatMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsChatLoading(false);
    }
  };

  const handleChatKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendChatMessage();
    }
  };

  const updateUI = async ({ prompt = '' }: { prompt: string }) => {

    setFetching(true);
    setFetchingTab(activeTab)
    const current_tab = activeTab
    const msg_prompt = prompt

    if (msg_prompt === '') {
      console.log('empty prompt')
      setFetching(false);
      setFetchingTab('')
      return;
    }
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

    console.log({ messages })
    const base_url = import.meta.env.VITE_SERVER_URL || 'https://api.spaces.fun'
    const resp = await fetch(`${base_url}/generate`,
      {
        method: "POST",
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages })
      }
    ).then((response) => {
      return response.json();
    }).catch((err) => {
      console.log(err);
      setFetching(false);
    })

    if (resp.resp) {
      const comp = removeWrapper(resp.resp.content[0].text);
      setComponentCode(comp);
      setActiveTab(current_tab)

      newCard({ type: 'component', component_code: comp })
    }

    setFetching(false);
    setFetchingTab('')
    console.log(resp);
  }

  useEffect(() => {
    async function setSpace() {
      const space = await db.spaces.get(activeTab);
      if (space) {
        setComponentCode(space.component)
      }
    }
    if (activeTab) {
      setSpace()
    }
  }, [activeTab])

  useEffect(() => {
    if (spaces?.length === 0) {
      db.spaces.add({
        title: 'welcome', 
        icon: getRandomEmoji(),
        cards: {
          welcome: {
            component_code: WelcomeComponent,
            type: 'component',
            title: 'welcome'
          }
        }
      })
    }

    if (activeTab === undefined && spaces?.length > 0) {
      setActiveTab(spaces[0]?.id)
    }
  }, [spaces])


  const newTab = () => {
    const timestamp = Date.now();
    const randomId = timestamp
    const key = 'untitled' + spaces.length
    db.spaces.add({ title: key, id: randomId, icon: getRandomEmoji(), cards: {} })
    setActiveTab(randomId);
  }

  const newCard = (card = undefined) => {
    const timestamp = Date.now();
    const randomId = timestamp
    const curr_space_index = spaces.findIndex((space) => space.id === activeTab)
    // const key = 'card' + (Object.keys(spaces[curr_space_index].cards).length  + 1)
    const key = 'card' + randomId

    const cards = spaces[curr_space_index].cards

    const newCard = card ? card : { type: 'text', title: 'untitled.txt' }

    console.log({ new: card })
    const newcards = {
      ...cards,
      [key]: newCard
    }
    console.log(cards, newcards)
    // db.spaces.update(activeTab, { cards: { ...cards , [key]: { type: 'text', title: 'untitled.txt' } } })
    db.spaces.update(activeTab, { cards: { ...newcards } })

  }

  const updateCard = (cardId, newCard) => {
    const curr_space_index = spaces.findIndex((space) => space.id === activeTab)
    const cards = spaces[curr_space_index].cards
    const updatedCard = { ...cards[cardId], ...newCard }
    db.spaces.update(activeTab, { cards: { ...cards, [cardId]: updatedCard } })
  }

  const deleteCard = (cardId) => {
    const curr_space_index = spaces.findIndex((space) => space.id === activeTab)
    const cards = spaces[curr_space_index].cards
    delete cards[cardId]
    db.spaces.update(activeTab, { cards: cards })
  }

  const updateTabName = (tabId, newName) => {
    db.spaces.update(tabId, { title: newName })
  }

  const archiveTab = (tabId) => {
    db.spaces.delete(tabId)
    setActiveTab(spaces[0]?.id)
  }

  const curr_space_index = spaces?.findIndex((space) => space.id === activeTab)
  const debugeroo = () => {
    console.log(spaces)
  }

  // const darkmode = `bg-slate-900 `
  const darkmode = `bg-gray-950`

  const isDark = theme.appearance === 'dark';

  const nodes = [
    {
      id: 'node-0', type: 'tableNode', position: { x: 0, y: 50 }, data: { label: 'Node 0' }
    },
    {
      id: 'node-1',
      type: 'componentNode',
      position: { x: 350, y: 50 },
      data: {
        label: 'Node 1',
        componentCode: componentCode,
        fetching: fetching,
        isDark: isDark,
        updateUI: updateUI,
        showEditor: showEditor,
        setComponentCode: setComponentCode,
        fetchingTab: fetchingTab,
        activeTab: activeTab,
      },
    },
  ];

  return (
    <section className={`task-home w-screen h-screen lg:max-w-full flex max-h-screen ${isDark ? darkmode : ''} bg-opacity-90`}>
      <div className="absolute flex flex-col items-center justify-center h-screen w-screen bg-indigo-400 bg-opacity-40 backdrop-blur-lg z-50 right-0 top-0 sm:hidden ">
        <ComputerDesktopIcon className="h-16 w-16" />
        <h1 className="text-white font-serif text-2xl color-purple-200">pls open on desktop</h1>
      </div>

      {/* Left Sidebar */}
      <div className="w-64 flex-shrink-0  flex flex-col p-4">
        {/* Header section in sidebar */}
        <div className={`flex flex-col gap-3 mb-6 pb-4 border-b ${isDark ? 'border-slate-700' : 'border-gray-300'}`}>
          <Button variant="soft" className={`${isDark ? 'text-white' : 'text-gray-900'} font-bold normal-case text-lg w-full justify-start rounded-xl`} onClick={debugeroo}>spaces.fun</Button>
          <p className={`font-mono text-xs opacity-50 px-2 ${isDark ? 'text-white' : 'text-gray-600'}`}>alpha v{`${VERSION}`}</p>
          
          {/* Pinned section - hidden for now */}
          {/* <div className="grid grid-cols-3 gap-2 px-2">
            <div className={`w-16 h-16 ${isDark ? 'bg-slate-700 bg-opacity-50 hover:bg-opacity-70' : 'bg-gray-200 bg-opacity-50 hover:bg-opacity-70'} rounded-xl flex items-center justify-center cursor-pointer transition-all`}>
              <CodeBracketIcon width="20" height="20" className={`${isDark ? 'text-white' : 'text-gray-700'} opacity-80`} />
            </div>
            <div className={`w-16 h-16 ${isDark ? 'bg-slate-700 bg-opacity-50 hover:bg-opacity-70' : 'bg-gray-200 bg-opacity-50 hover:bg-opacity-70'} rounded-xl flex items-center justify-center cursor-pointer transition-all`}>
              <DocumentTextIcon width="20" height="20" className={`${isDark ? 'text-white' : 'text-gray-700'} opacity-80`} />
            </div>
            <div className={`w-16 h-16 ${isDark ? 'bg-slate-700 bg-opacity-50 hover:bg-opacity-70' : 'bg-gray-200 bg-opacity-50 hover:bg-opacity-70'} rounded-xl flex items-center justify-center cursor-pointer transition-all`}>
              <PhotoIcon width="20" height="20" className={`${isDark ? 'text-white' : 'text-gray-700'} opacity-80`} />
            </div>
          </div> */}
        </div>

        {/* Tabs section in sidebar */}
        <div className={`flex flex-col gap-2 ${isDark ? 'text-white' : 'text-gray-900'} flex-1`}>
          <h3 className={`text-sm font-medium opacity-70 mb-2 px-2 ${isDark ? 'text-white' : 'text-gray-700'}`}>Spaces</h3>
          <div className="flex flex-col px-0">
            {spaces?.map((tab) => {
              return <TabButton
                key={tab.id}
                tabId={tab.id}
                tabTitle={tab.title}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                updateTabTitle={updateTabName}
                archiveTab={archiveTab}
                icon={tab.icon || getEmojiForSpace(tab.id)}
              />
            })}
            <Button variant="ghost" className={`${isDark ? 'text-white hover:bg-slate-700' : 'text-gray-900 hover:bg-gray-200'} w-auto justify-start text-sm px-3 py-2 mb-2 rounded-xl hover:bg-opacity-50 bg-transparent`} onClick={() => newTab()}>
              <PlusIcon width={16} height={16} className={`mr-2 ${isDark ? 'text-white' : 'text-gray-900'}`} />
              New Space
            </Button>
          </div>
        </div>

        {/* Bottom actions */}
        <div className={`flex flex-col gap-2 pt-4 border-t ${isDark ? 'border-slate-700' : 'border-gray-300'}`}>
          <Feedback />
          {/* <DesignToolbar /> */}
          <LoginButton />
        </div>
      </div>

      {/* Main Body */}
      <div className={`flex-1 flex flex-col overflow-hidden m-2 rounded-md ${isDark ? 'bg-slate-950 bg-opacity-60' : 'bg-gray-100 bg-opacity-60'}`}>
        {/* Top bar with chat toggle when panel is closed */}
        {!showPanel && (
          <div className="flex justify-end p-2">
            <IconButton 
              variant="ghost" 
              className="opacity-70 hover:opacity-100" 
              onClick={() => setShowPanel(true)}
            >
              <ChatBubbleLeftIcon width="20" height="20" className={isDark ? 'text-white' : 'text-gray-700'} />
            </IconButton>
          </div>
        )}
        <div className="flex flex-row flex-1 overflow-hidden rounded p-2 justify-center">

        {curr_space_index > -1 && Object.entries(spaces[curr_space_index]?.cards).length === 0 ?
          <CreatePromptPage updateUI={updateUI} fetching={fetching} newCard={newCard} />
          :
          <div className="flex-1 flex justify-center overflow-hidden gap-4">
            {(curr_space_index > -1) && Object.entries(spaces[curr_space_index]?.cards)?.map(([key, value]) => {
              return ( 
                <Resizable minWidth={value.type == "component" ? 600 : 300} className="flex-none w-fit max-w-full min-w-96 h-full" key={`${activeTab}-${key}`} >
                <SingleCard 
                    id={key} 
                    value={value} 
                    deleteCard={deleteCard}
                    updateCard={updateCard}
                    fetchingCard={fetchingCard}
                    setFetchingCard={setFetchingCard}

                    activeTab={activeTab}
                  />
               </Resizable>
              )
            })}
            {/* // <ReactFlow nodes={nodes} nodeTypes={nodeTypes} >
            //   <Background />
            // </ReactFlow> */}


            {/* <Button variant="surface" className="" onClick={()=>setShowNew(true)}>add page +</Button> */}
            {/* { showNew &&  
          <Card className="w-96 bg-slate-900 p-4">
            <p className="text-white">this is a card</p>
          </Card>
          } */}

          </div>
        }
        </div>
      </div>

      {/* Right Panel */}
      {showPanel && (
        <div className="w-72 flex-shrink-0 flex flex-col">
          {/* Header */}
          <div className="p-4 pb-0">
            <div className={`flex justify-between items-center mb-4 pb-2 border-b ${isDark ? 'border-slate-700' : 'border-gray-300'}`}>
              <h3 className={`text-sm font-medium opacity-70 ${isDark ? 'text-white' : 'text-gray-900'}`}>Chat</h3>
              <div className="flex items-center gap-1">
                <Popover.Root>
                  <Popover.Trigger>
                    <IconButton 
                      variant="ghost" 
                      className="opacity-70 hover:opacity-100"
                    >
                      <SwatchIcon width="16" height="16" className={isDark ? 'text-white' : 'text-gray-700'} />
                    </IconButton>
                  </Popover.Trigger>
                  <Popover.Content className={`${isDark ? 'bg-slate-900 bg-opacity-90 border-slate-700' : 'bg-white bg-opacity-90 border-gray-300'} backdrop-blur-sm border`} width="200px">
                    <div className="flex flex-col gap-3">
                      <h4 className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>Appearance</h4>
                      <SegmentedControl.Root 
                        value={theme.appearance} 
                        className="w-full"
                        onValueChange={(value) => {
                          setDesignMode(value);
                          setTheme({ ...theme, appearance: value });
                        }}
                      >
                        <SegmentedControl.Item value="light">
                          <SunIcon color={isDark ? "white" : "black"} width="16" />
                        </SegmentedControl.Item>
                        <SegmentedControl.Item value="dark">
                          <MoonIcon color={isDark ? "white" : "black"} width="16" />
                        </SegmentedControl.Item>
                      </SegmentedControl.Root>
                    </div>
                  </Popover.Content>
                </Popover.Root>
                <IconButton 
                  variant="ghost" 
                  className="opacity-70 hover:opacity-100" 
                  onClick={() => setShowPanel(false)}
                >
                  <XMarkIcon width="16" height="16" className={isDark ? 'text-white' : 'text-gray-700'} />
                </IconButton>
              </div>
            </div>
          </div>

          {/* Chat Messages Area */}
          <div className="flex-1 overflow-y-auto px-4">
            <div className="space-y-4 py-4 flex flex-col">
              {chatMessages.length === 0 ? (
              <div className={`text-xs opacity-60 text-center py-8 ${isDark ? 'text-white' : 'text-gray-600'}`}>
                Start a conversation with AI
              </div>
              ) : (
                chatMessages.map((message) => (
                  <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={` py-2 ${
                      message.type === 'user' 
                        ? `${isDark ? 'bg-slate-700 text-white' : 'bg-gray-200 text-gray-900'} rounded-2xl ml-4 max-w-[80%] px-2` 
                        : `${isDark ? 'text-white' : 'text-gray-900'} mr-4`
                    }`}>
                      <p className="text-sm leading-relaxed">{message.content}</p>
                      <div className="text-xs opacity-60 mt-1">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                ))
              )}
              <div ref={(el) => el?.scrollIntoView({ behavior: 'smooth' })} />
            </div>
          </div>
          
          {/* Chat Input - Fixed at bottom */}
          <div className="p-2 pt-0 ">
            <div className={`${isDark ? 'bg-slate-800 bg-opacity-50 border-slate-600' : 'bg-gray-100 bg-opacity-50 border-gray-300'} rounded-xl border p-2`}>
                <TextArea
                  placeholder={isChatLoading ? "Sending..." : "Wassup?"}
                  className={`w-full bg-transparent ${isDark ? 'text-white placeholder-gray-400' : 'text-gray-900 placeholder-gray-500'} text-sm resize-none border-0 outline-none mb-3 focus:border-0 focus:outline-none focus:ring-0`}
                  rows={2}
                  style={{ border: 'none', boxShadow: 'none' }}
                  value={chatInput}
                  disabled={isChatLoading}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={handleChatKeyDown}
                />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Switch 
                    checked={isDesignMode} 
                    onCheckedChange={setIsDesignMode}
                    size="1"
                    className="relative"
                  >
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      {isDesignMode ? (
                        <SwatchIcon width="12" height="12" className={isDark ? 'text-white' : 'text-gray-700'} />
                      ) : (
                        <ChatBubbleLeftIcon width="12" height="12" className={isDark ? 'text-white' : 'text-gray-700'} />
                      )}
                    </div>
                  </Switch>
                  <span className={`text-xs opacity-70 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {isDesignMode ? 'Design' : 'Chat'}
                  </span>
                </div>
                <IconButton 
                  variant="ghost" 
                  size="1" 
                  className={`${isChatLoading ? 'opacity-30' : 'opacity-60 hover:opacity-100'}`}
                  onClick={sendChatMessage}
                  disabled={isChatLoading || !chatInput.trim()}
                >
                   {isChatLoading ? (
                     <div className={`w-4 h-4 animate-spin rounded-full border-2 ${isDark ? 'border-white border-t-transparent' : 'border-gray-700 border-t-transparent'}`}></div>
                   ) : (
                     <PaperAirplaneIcon width="16" height="16" className={isDark ? 'text-white' : 'text-gray-700'} />
                   )}
                </IconButton>
              </div>
              </div>
            </div>
          </div>

      )}

      {/* <footer className="font-mono text-sm ml-2 absolute bottom-1 opacity-60 hover:opacity-100 left-2">
        <p>alpha ~ v{`${VERSION}`}</p>
      </footer> */}

    </section>
  );
}

const WelcomeComponent = `function WelcomeScreen () { 
  return (
    <div className="flex flex-col  justify-center w-full bg-slate-700 p-4 rounded-md bg-opacity-20">

      <h1 className="font-serif text-4xl">welcome to spaces</h1>
      <p className="font-serif text-lg pb-2">an infnite workspace to create personal tools ~ to get started: </p>
      <p className="font-serif text-lg">1. create a new tab to get started (the plus icon) </p>
      <p className="font-serif text-lg">2. type in the kind of app you want, or begin with the examples</p>
      <p className="font-serif text-lg">3. there are some things it cannot create. play around with it to test the limits</p>
      <p className="font-serif text-lg">4. after you create something, use the top bar to futher customize. try changing the look, or adding features.</p>
      <p className="font-serif text-lg">5. if something breaks, sometimes best to create a new tab and start over.</p>
      <p className="font-serif text-lg">6. have fun :) dm me with feedback pls!</p>

    </div>
  )
}`

const Test = () => {
  return (
    <div className="flex flex-col  justify-center w-full bg-slate-700 p-4 rounded-md bg-opacity-20">

      <h1 className="font-serif text-4xl">welcome to spaces</h1>
      <p className="font-serif text-lg pb-2">an infnite workspace to create personal tools ~ to get started: </p>
      <p className="font-serif text-lg">1. create a new tab to get started (the plus icon) </p>
      <p className="font-serif text-lg">2. type in the kind of app you want, or begin with the examples</p>
      <p className="font-serif text-lg">3. there are some things it cannot create. play around with it to test the limits</p>
      <p className="font-serif text-lg">4. after you create something, use the top bar to futher customize. try changing the look, or adding features.</p>
      <p className="font-serif text-lg">5. if something breaks, sometimes best to create a new tab and start over.</p>
      <p className="font-serif text-lg">6. have fun :) dm me with feedback pls!</p>

    </div>
  )
}

function ErrorBoundary({ children }) {
  const [hasError, setHasError] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (error) {
      setHasError(true);
    }
  }, [error]);

  if (hasError) {
    return <h1>Something went wrong.</h1>;
  }

  return children;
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

function PasswordScreen() {
  const [passInput, setPassInput] = useState('');

  const getInviteQueryParam = () => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('invite');
  };

  useEffect(() => {
    const getInviteQueryParam = () => {
      const urlParams = new URLSearchParams(window.location.search);
      const inv = urlParams.get('invite');
      if (invite_codes.includes(inv)) {
        setPassInput(inv);
      }
    };
    getInviteQueryParam()
  }
    , [])

  const handleChange = (event) => {
    setPassInput(event.target.value);
  };

  const handleSubit = () => {
    if (invite_codes.includes(passInput)) {
      localStorage.setItem('spaces_pw', passInput);
      window.location.reload();
    } else {
      console.log("wrong password. pls.")
    }
  }
  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen ">
      <div className="flex flex-col items-center text-center ">
        <h1 className="font-serif font-bold text-pink-950"> an infinite workspace  </h1>




        <Button variant="solid" size={"4"} color="pink" className="mt-4 font-serif font-bold"
          onClick={() => {
            window.open("https://airtable.com/appGmjWlr4Af06Q7h/pagUTO8HKMWMSWZpP/form", "_blank")
          }}>sign up for beta access
          <SparklesIcon className="h-8 w-8 text-white" /></Button>





        <Card className="m-2 max-w-md mt-8 bg-slate-950 bg-opacity-75" variant="classic">

          <TextField.Root placeholder="invite code" className="w-full font-mono mb-4" value={passInput} onChange={handleChange}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSubit()
              }
            }}
          >
            <TextField.Slot >
            </TextField.Slot>
            <TextField.Slot >
              <Button variant="ghost" size={"3"} onClick={handleSubit} color="iris" className="font-serif" highContrast>
                enter
              </Button>
            </TextField.Slot>
          </TextField.Root>

          <p className="text-white font-mono text-sm ">want an invite code? DM me your favorite productivity app on twitter <a className="text-white font-bold" href="https://x.com/razberrychai">@razberrychai</a> :) </p>
        </Card>

      </div>
    </div>
  )
}

function UpdateScreen({handleUpdate}) { 
  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen ">
      <div className="flex flex-col items-center text-center ">
        <h1 className="font-serif font-bold text-pink-950"> spaces.fun  </h1>

        <Card className="m-2 max-w-md mt-8 bg-slate-950 bg-opacity-75" variant="classic">
          <p className="text-white font-mono text-sm ">new update available! click below to upgrade to the latest version</p>
          <Button variant="solid w-full" size={"3"} onClick={handleUpdate} color="iris" className="font-serif" highContrast> Update </Button>
        </Card>

      </div>
    </div>
  )
}

function App() {
  const [showPassword, setShowPassword] = useState(true);
  const [loading, setLoading] = useState(true);
  const [isUpdated, setIsUpdated] = useState(false);
  const [showUpdateScreen, setShowUpdateScreen] = useState(false);
  
  useEffect(() => {
    const pass = localStorage.getItem('spaces_pw');
    if (invite_codes.includes(pass)) {
      setShowPassword(false);
    }

    const current_version = localStorage.getItem('spaces_version') 
    
    if (current_version == VERSION) {
      console.log("VERSION:", current_version, "~ latest")
      setIsUpdated(true);
    } else { 
      console.log("VERSION:" ,current_version, "~ out of date! upgrade:", VERSION)
      
      if (VERSION_UPDATES[VERSION]?.type === 'auto') {
        handleUpdate()
      } else if (VERSION_UPDATES[VERSION]?.type === 'manual') {
        setShowUpdateScreen(true)
      } else if (VERSION_UPDATES[VERSION]?.type === 'background') {
        // display optional update screen
      }
    }
    
    setLoading(false);
  }, [])

  const handleUpdate = () => {
    console.log("updating to version:", VERSION)
    // do something to handle update

    // on successful upgrade:
    localStorage.setItem('spaces_version', VERSION);
    setIsUpdated(true);
    setShowUpdateScreen(false);
  }


  return (
    <div className="App"
      style={{
        backgroundImage: `url('./bg.webp')`,
        backgroundPosition: 'center',
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat'
      }}
    >

      {!loading &&
        <>
          { showUpdateScreen ?
            <UpdateScreen handleUpdate={handleUpdate} />
            : 
          <>
            {showPassword ?
              <PasswordScreen /> :
              <Home />
            }
          </>
          }
        </>
      }

    </div>
  );
}

export default App;
