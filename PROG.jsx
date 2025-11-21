import React, { useState } from 'react';
import { Search, Trash2, FileText, Send } from 'lucide-react';

const MessagingApp = () => {
  // Initialize with test data
  const [sentMessages, setSentMessages] = useState([
    {
      id: "msg1",
      recipient: "+27834557896",
      message: "Did you get the cake?",
      hash: "hash001",
      flag: "Sent"
    },
    {
      id: "msg4",
      recipient: "0838884567",
      message: "It is dinner time!",
      hash: "hash004",
      flag: "Sent"
    }
  ]);

  const [disregardedMessages, setDisregardedMessages] = useState([
    {
      id: "msg3",
      recipient: "+27834484567",
      message: "Yohoooo, I am at your gate.",
      hash: "hash003",
      flag: "Disregard"
    }
  ]);

  const [storedMessages, setStoredMessages] = useState([
    {
      id: "msg2",
      recipient: "+27838884567",
      message: "Where are you? You are late! I have asked you to be on time.",
      hash: "hash002",
      flag: "Stored"
    },
    {
      id: "msg5",
      recipient: "+27838884567",
      message: "Ok, I am leaving without you.",
      hash: "hash005",
      flag: "Stored"
    }
  ]);

  const [messageHashes] = useState(["hash001", "hash002", "hash003", "hash004", "hash005"]);
  const [messageIds] = useState(["msg1", "msg2", "msg3", "msg4", "msg5"]);

  const [searchId, setSearchId] = useState("");
  const [searchRecipient, setSearchRecipient] = useState("");
  const [deleteHash, setDeleteHash] = useState("");
  const [activeView, setActiveView] = useState("home");
  const [searchResults, setSearchResults] = useState(null);

  // Get all messages combined
  const allMessages = [...sentMessages, ...disregardedMessages, ...storedMessages];

  // Feature a: Display sender and recipient of all sent messages
  const displaySentMessages = () => {
    setActiveView("sent");
    setSearchResults(null);
  };

  // Feature b: Display longest sent message
  const displayLongestMessage = () => {
    let longest = sentMessages[0];
    sentMessages.forEach(msg => {
      if (msg.message.length > longest.message.length) {
        longest = msg;
      }
    });
    setSearchResults({
      type: "longest",
      data: longest
    });
    setActiveView("result");
  };

  // Feature c: Search for message ID and display recipient and message
  const searchByMessageId = () => {
    const found = allMessages.find(msg => msg.id === searchId || msg.recipient === searchId);
    setSearchResults({
      type: "messageId",
      data: found || null
    });
    setActiveView("result");
  };

  // Feature d: Search for all messages sent to a particular recipient
  const searchByRecipient = () => {
    const found = allMessages.filter(msg => msg.recipient === searchRecipient);
    setSearchResults({
      type: "recipient",
      data: found
    });
    setActiveView("result");
  };

  // Feature e: Delete message using hash
  const deleteByHash = () => {
    const messageToDelete = allMessages.find(msg => msg.hash === deleteHash);
    
    if (messageToDelete) {
      setSentMessages(sentMessages.filter(msg => msg.hash !== deleteHash));
      setDisregardedMessages(disregardedMessages.filter(msg => msg.hash !== deleteHash));
      setStoredMessages(storedMessages.filter(msg => msg.hash !== deleteHash));
      
      setSearchResults({
        type: "delete",
        data: messageToDelete,
        success: true
      });
    } else {
      setSearchResults({
        type: "delete",
        data: null,
        success: false
      });
    }
    setActiveView("result");
    setDeleteHash("");
  };

  // Feature f: Display full report
  const displayReport = () => {
    setActiveView("report");
    setSearchResults(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h1 className="text-3xl font-bold text-indigo-900 mb-2">Message Management System</h1>
          <p className="text-gray-600">Store, Display, and Manage Messages</p>
        </header>

        {/* Navigation Buttons */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <button
              onClick={displaySentMessages}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition"
            >
              <Send size={20} />
              Display Sent Messages
            </button>
            <button
              onClick={displayLongestMessage}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-3 rounded-lg transition"
            >
              Display Longest Message
            </button>
            <button
              onClick={displayReport}
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-3 rounded-lg flex items-center justify-center gap-2 transition"
            >
              <FileText size={20} />
              Display Full Report
            </button>
          </div>
        </div>

        {/* Search and Delete Section */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Search & Delete</h2>
          
          <div className="grid md:grid-cols-3 gap-4">
            {/* Search by Message ID */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Search by Message ID</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  placeholder="Enter message ID"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <button
                  onClick={searchByMessageId}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg"
                >
                  <Search size={20} />
                </button>
              </div>
            </div>

            {/* Search by Recipient */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Search by Recipient</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={searchRecipient}
                  onChange={(e) => setSearchRecipient(e.target.value)}
                  placeholder="Enter recipient"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <button
                  onClick={searchByRecipient}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-lg"
                >
                  <Search size={20} />
                </button>
              </div>
            </div>

            {/* Delete by Hash */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Delete by Hash</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={deleteHash}
                  onChange={(e) => setDeleteHash(e.target.value)}
                  placeholder="Enter hash"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
                <button
                  onClick={deleteByHash}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Display Area */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {activeView === "home" && (
            <div className="text-center py-12">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Welcome to Message Management System</h3>
              <p className="text-gray-600">Select an action above to get started</p>
              <div className="mt-8 grid grid-cols-3 gap-4 text-left">
                <div className="border-l-4 border-blue-500 pl-4">
                  <p className="text-sm font-medium text-gray-500">Sent Messages</p>
                  <p className="text-3xl font-bold text-gray-900">{sentMessages.length}</p>
                </div>
                <div className="border-l-4 border-yellow-500 pl-4">
                  <p className="text-sm font-medium text-gray-500">Stored Messages</p>
                  <p className="text-3xl font-bold text-gray-900">{storedMessages.length}</p>
                </div>
                <div className="border-l-4 border-red-500 pl-4">
                  <p className="text-sm font-medium text-gray-500">Disregarded Messages</p>
                  <p className="text-3xl font-bold text-gray-900">{disregardedMessages.length}</p>
                </div>
              </div>
            </div>
          )}

          {activeView === "sent" && (
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Sent Messages</h3>
              <div className="space-y-4">
                {sentMessages.map((msg) => (
                  <div key={msg.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-500">Recipient</p>
                        <p className="font-semibold text-gray-900">{msg.recipient}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Message ID</p>
                        <p className="font-semibold text-gray-900">{msg.id}</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className="text-sm text-gray-500">Message</p>
                      <p className="text-gray-900">{msg.message}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeView === "result" && searchResults && (
            <div>
              {searchResults.type === "longest" && (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Longest Sent Message</h3>
                  <div className="border border-gray-200 rounded-lg p-6 bg-green-50">
                    <p className="text-sm text-gray-500 mb-2">Message ({searchResults.data.message.length} characters)</p>
                    <p className="text-lg text-gray-900 mb-4">"{searchResults.data.message}"</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Recipient: </span>
                        <span className="font-semibold">{searchResults.data.recipient}</span>
                      </div>
                      <div>
                        <span className="text-gray-500">Message ID: </span>
                        <span className="font-semibold">{searchResults.data.id}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {searchResults.type === "messageId" && (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Search Results</h3>
                  {searchResults.data ? (
                    <div className="border border-gray-200 rounded-lg p-6 bg-indigo-50">
                      <div className="space-y-3">
                        <div>
                          <p className="text-sm text-gray-500">Message ID</p>
                          <p className="font-semibold text-gray-900">{searchResults.data.id}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Recipient</p>
                          <p className="font-semibold text-gray-900">{searchResults.data.recipient}</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Message</p>
                          <p className="text-gray-900">"{searchResults.data.message}"</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-500">Status</p>
                          <p className="font-semibold text-gray-900">{searchResults.data.flag}</p>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-gray-600">No message found with that ID</p>
                  )}
                </div>
              )}

              {searchResults.type === "recipient" && (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Messages for Recipient: {searchRecipient}</h3>
                  {searchResults.data.length > 0 ? (
                    <div className="space-y-4">
                      {searchResults.data.map((msg) => (
                        <div key={msg.id} className="border border-gray-200 rounded-lg p-4 bg-indigo-50">
                          <div className="grid grid-cols-2 gap-4 mb-3">
                            <div>
                              <p className="text-sm text-gray-500">Message ID</p>
                              <p className="font-semibold text-gray-900">{msg.id}</p>
                            </div>
                            <div>
                              <p className="text-sm text-gray-500">Status</p>
                              <p className="font-semibold text-gray-900">{msg.flag}</p>
                            </div>
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Message</p>
                            <p className="text-gray-900">"{msg.message}"</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-600">No messages found for this recipient</p>
                  )}
                </div>
              )}

              {searchResults.type === "delete" && (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Delete Result</h3>
                  {searchResults.success ? (
                    <div className="border border-green-200 rounded-lg p-6 bg-green-50">
                      <p className="text-green-800 font-semibold mb-4">Message successfully deleted!</p>
                      <div className="text-sm space-y-2">
                        <p><span className="text-gray-500">Deleted Message: </span>"{searchResults.data.message}"</p>
                        <p><span className="text-gray-500">Recipient: </span>{searchResults.data.recipient}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="border border-red-200 rounded-lg p-6 bg-red-50">
                      <p className="text-red-800 font-semibold">No message found with that hash</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {activeView === "report" && (
            <div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Full Message Report</h3>
              <div className="space-y-6">
                {sentMessages.map((msg) => (
                  <div key={msg.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <p className="text-sm font-medium text-gray-500">Message Hash</p>
                        <p className="text-gray-900 font-mono">{msg.hash}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Recipient</p>
                        <p className="text-gray-900">{msg.recipient}</p>
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-500">Status</p>
                        <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                          {msg.flag}
                        </span>
                      </div>
                    </div>
                    <div className="mt-4">
                      <p className="text-sm font-medium text-gray-500 mb-1">Message</p>
                      <p className="text-gray-900 bg-gray-50 p-3 rounded">"{msg.message}"</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

