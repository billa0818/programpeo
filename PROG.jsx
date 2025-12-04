import React, { useState } from 'react';
import { Search, Trash2, FileText, Send } from 'lucide-react';

const MessagingApp = () => {
  // Arrays to store messages as specified in requirements
  const [sentMessagesArray, setSentMessagesArray] = useState([
    "Did you get the cake?",
    "It is dinner time!"
  ]);

  const [disregardedMessagesArray, setDisregardedMessagesArray] = useState([
    "Yohoooo, I am at your gate."
  ]);

  const [storedMessagesArray, setStoredMessagesArray] = useState([
    "Where are you? You are late! I have asked you to be on time.",
    "Ok, I am leaving without you."
  ]);

  const [messageHashArray] = useState([
    "hash001",
    "hash002", 
    "hash003",
    "hash004",
    "hash005"
  ]);

  const [messageIdArray] = useState([
    "msg1",
    "msg2",
    "msg3",
    "msg4",
    "msg5"
  ]);

  // Additional arrays to track relationships
  const [recipientsArray] = useState([
    "+27834557896",  // msg1
    "+27838884567",  // msg2
    "+27834484567",  // msg3
    "0838884567",    // msg4
    "+27838884567"   // msg5
  ]);

  const [flagsArray] = useState([
    "Sent",       // msg1
    "Stored",     // msg2
    "Disregard",  // msg3
    "Sent",       // msg4
    "Stored"      // msg5
  ]);

  // Combined messages array for easier searching
  const [allMessagesArray] = useState([
    "Did you get the cake?",
    "Where are you? You are late! I have asked you to be on time.",
    "Yohoooo, I am at your gate.",
    "It is dinner time!",
    "Ok, I am leaving without you."
  ]);

  const [searchId, setSearchId] = useState("");
  const [searchRecipient, setSearchRecipient] = useState("");
  const [deleteHash, setDeleteHash] = useState("");
  const [activeView, setActiveView] = useState("home");
  const [searchResults, setSearchResults] = useState(null);

  // Feature a: Display sender and recipient of all sent messages
  const displaySentMessages = () => {
    const results = [];
    for (let i = 0; i < sentMessagesArray.length; i++) {
      const messageIndex = allMessagesArray.indexOf(sentMessagesArray[i]);
      results.push({
        message: sentMessagesArray[i],
        recipient: recipientsArray[messageIndex],
        id: messageIdArray[messageIndex],
        hash: messageHashArray[messageIndex]
      });
    }
    setSearchResults({
      type: "sentList",
      data: results
    });
    setActiveView("result");
  };

  // Feature b: Display longest sent message
  const displayLongestMessage = () => {
    let longestMessage = sentMessagesArray[0];
    let longestIndex = 0;

    for (let i = 1; i < sentMessagesArray.length; i++) {
      if (sentMessagesArray[i].length > longestMessage.length) {
        longestMessage = sentMessagesArray[i];
        longestIndex = i;
      }
    }

    const messageIndex = allMessagesArray.indexOf(longestMessage);
    
    setSearchResults({
      type: "longest",
      data: {
        message: longestMessage,
        recipient: recipientsArray[messageIndex],
        id: messageIdArray[messageIndex],
        length: longestMessage.length
      }
    });
    setActiveView("result");
  };

  // Feature c: Search for message ID and display recipient and message
  const searchByMessageId = () => {
    let foundIndex = -1;
    
    // Search in messageIdArray
    for (let i = 0; i < messageIdArray.length; i++) {
      if (messageIdArray[i] === searchId) {
        foundIndex = i;
        break;
      }
    }

    // Also search in recipientsArray if not found
    if (foundIndex === -1) {
      for (let i = 0; i < recipientsArray.length; i++) {
        if (recipientsArray[i] === searchId) {
          foundIndex = i;
          break;
        }
      }
    }

    if (foundIndex !== -1) {
      setSearchResults({
        type: "messageId",
        data: {
          id: messageIdArray[foundIndex],
          recipient: recipientsArray[foundIndex],
          message: allMessagesArray[foundIndex],
          flag: flagsArray[foundIndex]
        }
      });
    } else {
      setSearchResults({
        type: "messageId",
        data: null
      });
    }
    setActiveView("result");
  };

  // Feature d: Search for all messages sent to a particular recipient
  const searchByRecipient = () => {
    const foundMessages = [];
    
    for (let i = 0; i < recipientsArray.length; i++) {
      if (recipientsArray[i] === searchRecipient) {
        foundMessages.push({
          id: messageIdArray[i],
          recipient: recipientsArray[i],
          message: allMessagesArray[i],
          flag: flagsArray[i],
          hash: messageHashArray[i]
        });
      }
    }

    setSearchResults({
      type: "recipient",
      data: foundMessages
    });
    setActiveView("result");
  };

  // Feature e: Delete message using hash
  const deleteByHash = () => {
    let foundIndex = -1;
    
    for (let i = 0; i < messageHashArray.length; i++) {
      if (messageHashArray[i] === deleteHash) {
        foundIndex = i;
        break;
      }
    }

    if (foundIndex !== -1) {
      const messageToDelete = allMessagesArray[foundIndex];
      const flagToCheck = flagsArray[foundIndex];
      
      // Remove from appropriate array
      if (flagToCheck === "Sent") {
        const newSentArray = [];
        for (let i = 0; i < sentMessagesArray.length; i++) {
          if (sentMessagesArray[i] !== messageToDelete) {
            newSentArray.push(sentMessagesArray[i]);
          }
        }
        setSentMessagesArray(newSentArray);
      } else if (flagToCheck === "Stored") {
        const newStoredArray = [];
        for (let i = 0; i < storedMessagesArray.length; i++) {
          if (storedMessagesArray[i] !== messageToDelete) {
            newStoredArray.push(storedMessagesArray[i]);
          }
        }
        setStoredMessagesArray(newStoredArray);
      } else if (flagToCheck === "Disregard") {
        const newDisregardedArray = [];
        for (let i = 0; i < disregardedMessagesArray.length; i++) {
          if (disregardedMessagesArray[i] !== messageToDelete) {
            newDisregardedArray.push(disregardedMessagesArray[i]);
          }
        }
        setDisregardedMessagesArray(newDisregardedArray);
      }

      setSearchResults({
        type: "delete",
        data: {
          message: messageToDelete,
          recipient: recipientsArray[foundIndex]
        },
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
    const reportData = [];
    
    for (let i = 0; i < allMessagesArray.length; i++) {
      if (flagsArray[i] === "Sent") {
        reportData.push({
          hash: messageHashArray[i],
          recipient: recipientsArray[i],
          message: allMessagesArray[i],
          id: messageIdArray[i],
          flag: flagsArray[i]
        });
      }
    }

    setSearchResults({
      type: "report",
      data: reportData
    });
    setActiveView("result");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h1 className="text-3xl font-bold text-indigo-900 mb-2">Message Management System</h1>
          <p className="text-gray-600">Store, Display, and Manage Messages Using Arrays</p>
        </header>

        {/* Array Status Display */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Array Status</h2>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <p className="text-sm font-medium text-gray-500">Sent Messages</p>
              <p className="text-3xl font-bold text-gray-900">{sentMessagesArray.length}</p>
            </div>
            <div className="border-l-4 border-yellow-500 pl-4">
              <p className="text-sm font-medium text-gray-500">Stored Messages</p>
              <p className="text-3xl font-bold text-gray-900">{storedMessagesArray.length}</p>
            </div>
            <div className="border-l-4 border-red-500 pl-4">
              <p className="text-sm font-medium text-gray-500">Disregarded</p>
              <p className="text-3xl font-bold text-gray-900">{disregardedMessagesArray.length}</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <p className="text-sm font-medium text-gray-500">Message IDs</p>
              <p className="text-3xl font-bold text-gray-900">{messageIdArray.length}</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <p className="text-sm font-medium text-gray-500">Message Hashes</p>
              <p className="text-3xl font-bold text-gray-900">{messageHashArray.length}</p>
            </div>
          </div>
        </div>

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
                  placeholder="e.g., msg4 or 0838884567"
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
                  placeholder="+27838884567"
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
                  placeholder="e.g., hash002"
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
              <p className="text-gray-600 mb-8">Select an action above to work with the message arrays</p>
              
              <div className="text-left space-y-4 max-w-2xl mx-auto">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Sent Messages Array:</h4>
                  <div className="space-y-1 text-sm text-gray-700">
                    {sentMessagesArray.map((msg, idx) => (
                      <p key={idx}>• "{msg}"</p>
                    ))}
                  </div>
                </div>
                
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Stored Messages Array:</h4>
                  <div className="space-y-1 text-sm text-gray-700">
                    {storedMessagesArray.map((msg, idx) => (
                      <p key={idx}>• "{msg}"</p>
                    ))}
                  </div>
                </div>
                
                <div className="bg-red-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-2">Disregarded Messages Array:</h4>
                  <div className="space-y-1 text-sm text-gray-700">
                    {disregardedMessagesArray.map((msg, idx) => (
                      <p key={idx}>• "{msg}"</p>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeView === "result" && searchResults && (
            <div>
              {searchResults.type === "sentList" && (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Sent Messages (Sender & Recipient)</h3>
                  <div className="space-y-4">
                    {searchResults.data.map((msg, idx) => (
                      <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition">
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
                          <p className="text-gray-900">"{msg.message}"</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {searchResults.type === "longest" && (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Longest Sent Message</h3>
                  <div className="border border-gray-200 rounded-lg p-6 bg-green-50">
                    <p className="text-sm text-gray-500 mb-2">Message ({searchResults.data.length} characters)</p>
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
                    <p className="text-gray-600 bg-red-50 p-4 rounded">No message found with that ID in the arrays</p>
                  )}
                </div>
              )}

              {searchResults.type === "recipient" && (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Messages for Recipient: {searchRecipient}</h3>
                  {searchResults.data.length > 0 ? (
                    <div className="space-y-4">
                      {searchResults.data.map((msg, idx) => (
                        <div key={idx} className="border border-gray-200 rounded-lg p-4 bg-indigo-50">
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
                      <p className="text-sm text-gray-500 mt-2">Found {searchResults.data.length} message(s) in arrays</p>
                    </div>
                  ) : (
                    <p className="text-gray-600 bg-yellow-50 p-4 rounded">No messages found for this recipient in the arrays</p>
                  )}
                </div>
              )}

              {searchResults.type === "delete" && (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Delete Result</h3>
                  {searchResults.success ? (
                    <div className="border border-green-200 rounded-lg p-6 bg-green-50">
                      <p className="text-green-800 font-semibold mb-4">Message successfully deleted from array!</p>
                      <div className="text-sm space-y-2">
                        <p><span className="text-gray-500">Deleted Message: </span>"{searchResults.data.message}"</p>
                        <p><span className="text-gray-500">Recipient: </span>{searchResults.data.recipient}</p>
                      </div>
                    </div>
                  ) : (
                    <div className="border border-red-200 rounded-lg p-6 bg-red-50">
                      <p className="text-red-800 font-semibold">No message found with that hash in the arrays</p>
                    </div>
                  )}
                </div>
              )}

              {searchResults.type === "report" && (
                <div>
                  <h3 className="text-2xl font-semibold text-gray-800 mb-4">Full Message Report</h3>
                  <p className="text-sm text-gray-600 mb-4">Displaying all sent messages from the arrays</p>
                  <div className="space-y-6">
                    {searchResults.data.map((msg, idx) => (
                      <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition">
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
                            <p className="text-sm font-medium text-gray-500">Message ID</p>
                            <p className="text-gray-900">{msg.id}</p>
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
          )}
        </div>
      </div>
    </div>
  );
};

export default MessagingApp;
