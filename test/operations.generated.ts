// Generated. Every operation of the reference: used by the contract test.
export const operations = [
 {
  "prop": "sms",
  "name": "sos",
  "method": "POST",
  "path": "/sms/sos",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "sms",
  "name": "send",
  "method": "POST",
  "path": "/sms/send",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "sms",
  "name": "quote",
  "method": "POST",
  "path": "/sms/quote",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "sms",
  "name": "pattern",
  "method": "POST",
  "path": "/sms/pattern",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "sms",
  "name": "listMessages",
  "method": "GET",
  "path": "/sms/messages",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "sms",
  "name": "getMessage",
  "method": "GET",
  "path": "/sms/messages/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "sms",
  "name": "listLines",
  "method": "GET",
  "path": "/sms/lines",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "sms",
  "name": "scheduled",
  "method": "GET",
  "path": "/sms/scheduled",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "sms",
  "name": "cancelBatch",
  "method": "POST",
  "path": "/sms/batches/{id}/cancel",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "sms",
  "name": "batchPause",
  "method": "POST",
  "path": "/sms/batches/{id}/pause",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "sms",
  "name": "batchResume",
  "method": "POST",
  "path": "/sms/batches/{id}/resume",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "sms",
  "name": "check",
  "method": "POST",
  "path": "/sms/messages/{id}/check",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "listGroups",
  "method": "GET",
  "path": "/phonebook/groups",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "createGroup",
  "method": "POST",
  "path": "/phonebook/groups",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "addContacts",
  "method": "POST",
  "path": "/phonebook/groups/{id}/contacts",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "getGroup",
  "method": "GET",
  "path": "/phonebook/groups/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "updateGroup",
  "method": "PATCH",
  "path": "/phonebook/groups/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "deleteGroup",
  "method": "DELETE",
  "path": "/phonebook/groups/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "listGroupContacts",
  "method": "GET",
  "path": "/phonebook/groups/{id}/contacts",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "importContacts",
  "method": "POST",
  "path": "/phonebook/groups/{id}/import",
  "pathParams": [
   "id"
  ],
  "files": [
   "file"
  ]
 },
 {
  "prop": "phonebook",
  "name": "addGroupMembers",
  "method": "POST",
  "path": "/phonebook/groups/{id}/members",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "removeGroupMember",
  "method": "DELETE",
  "path": "/phonebook/groups/{id}/contacts/{contactId}",
  "pathParams": [
   "id",
   "contactId"
  ],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "removeGroupMembers",
  "method": "POST",
  "path": "/phonebook/groups/{id}/members/remove",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "listContacts",
  "method": "GET",
  "path": "/phonebook/contacts",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "createContact",
  "method": "POST",
  "path": "/phonebook/contacts",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "deleteContacts",
  "method": "POST",
  "path": "/phonebook/contacts/delete",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "updateContact",
  "method": "PATCH",
  "path": "/phonebook/contacts/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "phonebook",
  "name": "deleteContact",
  "method": "DELETE",
  "path": "/phonebook/contacts/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "broker",
  "name": "list",
  "method": "GET",
  "path": "/broker/bots",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "broker",
  "name": "get",
  "method": "GET",
  "path": "/broker/bots/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "broker",
  "name": "create",
  "method": "POST",
  "path": "/broker/bots",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "broker",
  "name": "rename",
  "method": "PATCH",
  "path": "/broker/bots/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "broker",
  "name": "replaceToken",
  "method": "PUT",
  "path": "/broker/bots/{id}/token",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "broker",
  "name": "rotate",
  "method": "POST",
  "path": "/broker/bots/{id}/rotate",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "broker",
  "name": "delete",
  "method": "DELETE",
  "path": "/broker/bots/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "broker",
  "name": "request",
  "method": "POST",
  "path": "/broker/bots/{id}/request",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "broker",
  "name": "getUpdates",
  "method": "POST",
  "path": "/broker/bots/{id}/updates",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "broker",
  "name": "getWebhook",
  "method": "GET",
  "path": "/broker/bots/{id}/webhook",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "broker",
  "name": "setWebhook",
  "method": "PUT",
  "path": "/broker/bots/{id}/webhook",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "broker",
  "name": "deleteWebhook",
  "method": "DELETE",
  "path": "/broker/bots/{id}/webhook",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "broker",
  "name": "move",
  "method": "POST",
  "path": "/broker/bots/{id}/move",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "wallet",
  "name": "get",
  "method": "GET",
  "path": "/wallet",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "wallet",
  "name": "transactions",
  "method": "GET",
  "path": "/wallet/transactions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "send",
  "method": "POST",
  "path": "/email/send",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "getStatus",
  "method": "GET",
  "path": "/email/outbound/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "listOutbound",
  "method": "GET",
  "path": "/email/outbound",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "cancel",
  "method": "POST",
  "path": "/email/outbound/{id}/cancel",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "otp",
  "method": "GET",
  "path": "/email/otp",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "otpWait",
  "method": "GET",
  "path": "/email/otp/wait",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "listMessages",
  "method": "GET",
  "path": "/email/messages",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "getMessage",
  "method": "GET",
  "path": "/email/messages/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "messageActions",
  "method": "POST",
  "path": "/email/messages/actions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "listDomains",
  "method": "GET",
  "path": "/email/domains",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "addDomain",
  "method": "POST",
  "path": "/email/domains",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "checkDomain",
  "method": "POST",
  "path": "/email/domains/{id}/check",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "createMailbox",
  "method": "POST",
  "path": "/email/mailboxes",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "putTemplate",
  "method": "PUT",
  "path": "/email/templates",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "addSuppression",
  "method": "POST",
  "path": "/email/suppressions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "me",
  "method": "GET",
  "path": "/email/me",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "info",
  "method": "GET",
  "path": "/email/info",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "report",
  "method": "GET",
  "path": "/email/report",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "outboundCsv",
  "method": "GET",
  "path": "/email/outbound.csv",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "counts",
  "method": "GET",
  "path": "/email/counts",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "thread",
  "method": "GET",
  "path": "/email/threads/{threadId}",
  "pathParams": [
   "threadId"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "check",
  "method": "POST",
  "path": "/email/check",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "checkSender",
  "method": "POST",
  "path": "/email/messages/{id}/check-sender",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "saveDraft",
  "method": "POST",
  "path": "/email/drafts",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "emptyFolder",
  "method": "POST",
  "path": "/email/messages/empty",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "sync",
  "method": "POST",
  "path": "/email/sync",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "listMailboxes",
  "method": "GET",
  "path": "/email/mailboxes",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "mailboxSettings",
  "method": "GET",
  "path": "/email/mailboxes/{id}/settings",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "updateMailbox",
  "method": "PATCH",
  "path": "/email/mailboxes/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "resetMailboxPassword",
  "method": "POST",
  "path": "/email/mailboxes/{id}/password",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "deleteMailbox",
  "method": "DELETE",
  "path": "/email/mailboxes/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "getDomain",
  "method": "GET",
  "path": "/email/domains/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "setCatchAll",
  "method": "PUT",
  "path": "/email/domains/{id}/catch-all",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "deleteDomain",
  "method": "DELETE",
  "path": "/email/domains/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "listAliases",
  "method": "GET",
  "path": "/email/domains/{id}/aliases",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "addAlias",
  "method": "POST",
  "path": "/email/domains/{id}/aliases",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "updateAlias",
  "method": "PATCH",
  "path": "/email/aliases/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "deleteAlias",
  "method": "DELETE",
  "path": "/email/aliases/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "listContacts",
  "method": "GET",
  "path": "/email/contacts",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "addContact",
  "method": "POST",
  "path": "/email/contacts",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "updateContact",
  "method": "PATCH",
  "path": "/email/contacts/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "deleteContact",
  "method": "DELETE",
  "path": "/email/contacts/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "contactsCsv",
  "method": "GET",
  "path": "/email/contacts.csv",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "importContactsCsv",
  "method": "POST",
  "path": "/email/contacts/import/csv",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "importContactsVcard",
  "method": "POST",
  "path": "/email/contacts/import/vcard",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "listLabels",
  "method": "GET",
  "path": "/email/labels",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "addLabel",
  "method": "POST",
  "path": "/email/labels",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "updateLabel",
  "method": "PATCH",
  "path": "/email/labels/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "deleteLabel",
  "method": "DELETE",
  "path": "/email/labels/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "listRules",
  "method": "GET",
  "path": "/email/rules",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "addRule",
  "method": "POST",
  "path": "/email/rules",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "updateRule",
  "method": "PATCH",
  "path": "/email/rules/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "deleteRule",
  "method": "DELETE",
  "path": "/email/rules/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "listTemplates",
  "method": "GET",
  "path": "/email/templates",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "deleteTemplate",
  "method": "DELETE",
  "path": "/email/templates/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "listSuppressions",
  "method": "GET",
  "path": "/email/suppressions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "removeSuppression",
  "method": "DELETE",
  "path": "/email/suppressions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "listOtpRelays",
  "method": "GET",
  "path": "/email/otp-relays",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "addOtpRelay",
  "method": "POST",
  "path": "/email/otp-relays",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "email",
  "name": "verifyOtpRelay",
  "method": "POST",
  "path": "/email/otp-relays/{id}/verify",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "resendOtpRelay",
  "method": "POST",
  "path": "/email/otp-relays/{id}/resend",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "testOtpRelay",
  "method": "POST",
  "path": "/email/otp-relays/{id}/test",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "toggleOtpRelay",
  "method": "PATCH",
  "path": "/email/otp-relays/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "deleteOtpRelay",
  "method": "DELETE",
  "path": "/email/otp-relays/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "email",
  "name": "senderIcon",
  "method": "GET",
  "path": "/email/sender-icon/{domain}",
  "pathParams": [
   "domain"
  ],
  "files": []
 },
 {
  "prop": "tts",
  "name": "getSay",
  "method": "GET",
  "path": "/tts/say",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "tts",
  "name": "sayPost",
  "method": "POST",
  "path": "/tts/say",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "tts",
  "name": "info",
  "method": "GET",
  "path": "/public/tts/info",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "ai",
  "name": "models",
  "method": "GET",
  "path": "/ai/models",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "ai",
  "name": "balance",
  "method": "GET",
  "path": "/ai/balance",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "ai",
  "name": "chat",
  "method": "POST",
  "path": "/ai/chat/completions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "ai",
  "name": "images",
  "method": "POST",
  "path": "/ai/images/generations",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "ai",
  "name": "embeddings",
  "method": "POST",
  "path": "/ai/embeddings",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "ai",
  "name": "moderations",
  "method": "POST",
  "path": "/ai/moderations",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "ai",
  "name": "transcriptions",
  "method": "POST",
  "path": "/ai/audio/transcriptions",
  "pathParams": [],
  "files": [
   "file"
  ]
 },
 {
  "prop": "ai",
  "name": "decisions",
  "method": "POST",
  "path": "/ai/decisions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "ai",
  "name": "rerank",
  "method": "POST",
  "path": "/ai/rerank",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "ai",
  "name": "audio",
  "method": "POST",
  "path": "/ai/audio/generations",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "video",
  "name": "models",
  "method": "GET",
  "path": "/video/models",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "video",
  "name": "create",
  "method": "POST",
  "path": "/video/jobs",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "video",
  "name": "list",
  "method": "GET",
  "path": "/video/jobs",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "video",
  "name": "get",
  "method": "GET",
  "path": "/video/jobs/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "video",
  "name": "cancel",
  "method": "POST",
  "path": "/video/jobs/{id}/cancel",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "video",
  "name": "file",
  "method": "GET",
  "path": "/video/jobs/{id}/file",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "verify",
  "name": "info",
  "method": "GET",
  "path": "/verify/info",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "verify",
  "name": "create",
  "method": "POST",
  "path": "/verify/sessions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "verify",
  "name": "list",
  "method": "GET",
  "path": "/verify/sessions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "verify",
  "name": "get",
  "method": "GET",
  "path": "/verify/sessions/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "verify",
  "name": "cancel",
  "method": "POST",
  "path": "/verify/sessions/{id}/cancel",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "verify",
  "name": "stats",
  "method": "GET",
  "path": "/verify/stats",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "verify",
  "name": "publicInfo",
  "method": "GET",
  "path": "/verify/{token}",
  "pathParams": [
   "token"
  ],
  "files": []
 },
 {
  "prop": "verify",
  "name": "publicConfirm",
  "method": "POST",
  "path": "/verify/{token}/confirm",
  "pathParams": [
   "token"
  ],
  "files": []
 },
 {
  "prop": "verify",
  "name": "publicResend",
  "method": "POST",
  "path": "/verify/{token}/resend",
  "pathParams": [
   "token"
  ],
  "files": []
 },
 {
  "prop": "services",
  "name": "availability",
  "method": "GET",
  "path": "/services/availability",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "services",
  "name": "prices",
  "method": "GET",
  "path": "/services/prices",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "services",
  "name": "intlRates",
  "method": "GET",
  "path": "/services/international/rates",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "services",
  "name": "voicefiles",
  "method": "GET",
  "path": "/services/voicefile/files",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "services",
  "name": "smartApps",
  "method": "GET",
  "path": "/services/smart/apps",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "services",
  "name": "route",
  "method": "GET",
  "path": "/services/{product}/route",
  "pathParams": [
   "product"
  ],
  "files": []
 },
 {
  "prop": "services",
  "name": "audience",
  "method": "GET",
  "path": "/services/{product}/audience",
  "pathParams": [
   "product"
  ],
  "files": []
 },
 {
  "prop": "services",
  "name": "quote",
  "method": "POST",
  "path": "/services/{product}/quote",
  "pathParams": [
   "product"
  ],
  "files": []
 },
 {
  "prop": "services",
  "name": "create",
  "method": "POST",
  "path": "/services/{product}",
  "pathParams": [
   "product"
  ],
  "files": []
 },
 {
  "prop": "services",
  "name": "list",
  "method": "GET",
  "path": "/services/{product}",
  "pathParams": [
   "product"
  ],
  "files": []
 },
 {
  "prop": "services",
  "name": "get",
  "method": "GET",
  "path": "/services/{product}/{id}",
  "pathParams": [
   "product",
   "id"
  ],
  "files": []
 },
 {
  "prop": "services",
  "name": "refresh",
  "method": "POST",
  "path": "/services/{product}/{id}/refresh",
  "pathParams": [
   "product",
   "id"
  ],
  "files": []
 },
 {
  "prop": "services",
  "name": "cancel",
  "method": "POST",
  "path": "/services/{product}/{id}/cancel",
  "pathParams": [
   "product",
   "id"
  ],
  "files": []
 },
 {
  "prop": "voip",
  "name": "price",
  "method": "GET",
  "path": "/voip/price",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voip",
  "name": "call",
  "method": "POST",
  "path": "/voip/calls",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voip",
  "name": "calls",
  "method": "GET",
  "path": "/voip/calls",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voip",
  "name": "otp",
  "method": "POST",
  "path": "/voip/otp",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voip",
  "name": "live",
  "method": "GET",
  "path": "/voip/live",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "linkTracker",
  "name": "send",
  "method": "POST",
  "path": "/link-tracker/send",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "linkTracker",
  "name": "holdouts",
  "method": "GET",
  "path": "/link-tracker/holdouts",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "linkTracker",
  "name": "holdoutNow",
  "method": "POST",
  "path": "/link-tracker/holdouts/{id}/send-now",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "linkTracker",
  "name": "campaigns",
  "method": "GET",
  "path": "/link-tracker/campaigns",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "linkTracker",
  "name": "campaign",
  "method": "GET",
  "path": "/link-tracker/campaigns/{batchId}",
  "pathParams": [
   "batchId"
  ],
  "files": []
 },
 {
  "prop": "numberBanks",
  "name": "list",
  "method": "GET",
  "path": "/number-banks",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "numberBanks",
  "name": "facets",
  "method": "GET",
  "path": "/number-banks/{id}/facets",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "numberBanks",
  "name": "quote",
  "method": "POST",
  "path": "/number-banks/quote",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "numberBanks",
  "name": "send",
  "method": "POST",
  "path": "/number-banks/send",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "projectSms",
  "name": "send",
  "method": "POST",
  "path": "/project-sms/send",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "projectSms",
  "name": "pattern",
  "method": "POST",
  "path": "/project-sms/pattern",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "projectSms",
  "name": "quote",
  "method": "POST",
  "path": "/project-sms/quote",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "projectSms",
  "name": "messages",
  "method": "GET",
  "path": "/project-sms/messages",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "projectSms",
  "name": "usage",
  "method": "GET",
  "path": "/project-sms/usage",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "bots",
  "name": "info",
  "method": "GET",
  "path": "/botbuilder/info",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "bots",
  "name": "list",
  "method": "GET",
  "path": "/botbuilder/bots",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "bots",
  "name": "get",
  "method": "GET",
  "path": "/botbuilder/bots/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "bots",
  "name": "customers",
  "method": "GET",
  "path": "/botbuilder/bots/{id}/customers",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "bots",
  "name": "subscribers",
  "method": "GET",
  "path": "/botbuilder/bots/{id}/subscribers",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "bots",
  "name": "messages",
  "method": "GET",
  "path": "/botbuilder/bots/{id}/messages",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "bots",
  "name": "stats",
  "method": "GET",
  "path": "/botbuilder/bots/{id}/stats",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "bots",
  "name": "shopOrders",
  "method": "GET",
  "path": "/botbuilder/bots/{id}/shop/orders",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "bots",
  "name": "shopStats",
  "method": "GET",
  "path": "/botbuilder/bots/{id}/shop/stats",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "bots",
  "name": "send",
  "method": "POST",
  "path": "/botbuilder/bots/{id}/send",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "bots",
  "name": "otp",
  "method": "POST",
  "path": "/botbuilder/bots/{id}/otp",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "listApps",
  "method": "GET",
  "path": "/sdk-apps",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "push",
  "name": "getApp",
  "method": "GET",
  "path": "/sdk-apps/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "createApp",
  "method": "POST",
  "path": "/sdk-apps",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "push",
  "name": "updateApp",
  "method": "PATCH",
  "path": "/sdk-apps/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "appCredential",
  "method": "PUT",
  "path": "/sdk-apps/{id}/credential",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "rotateApp",
  "method": "POST",
  "path": "/sdk-apps/{id}/rotate-key",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "moveApp",
  "method": "POST",
  "path": "/sdk-apps/{id}/move",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "deleteApp",
  "method": "DELETE",
  "path": "/sdk-apps/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "listDevices",
  "method": "GET",
  "path": "/sdk-apps/{id}/devices",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "device",
  "method": "GET",
  "path": "/sdk-apps/{id}/devices/{deviceId}",
  "pathParams": [
   "id",
   "deviceId"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "deleteDevice",
  "method": "DELETE",
  "path": "/sdk-apps/{id}/devices/{deviceId}",
  "pathParams": [
   "id",
   "deviceId"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "contactLookup",
  "method": "GET",
  "path": "/sdk-apps/{id}/contacts",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "deviceLink",
  "method": "PUT",
  "path": "/sdk-apps/{id}/devices/{deviceId}/contact",
  "pathParams": [
   "id",
   "deviceId"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "deviceUnlink",
  "method": "DELETE",
  "path": "/sdk-apps/{id}/devices/{deviceId}/contact",
  "pathParams": [
   "id",
   "deviceId"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "send",
  "method": "POST",
  "path": "/sdk-apps/{id}/send",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "cancelMessage",
  "method": "POST",
  "path": "/sdk-apps/{id}/messages/{messageId}/cancel",
  "pathParams": [
   "id",
   "messageId"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "listMessages",
  "method": "GET",
  "path": "/sdk-apps/{id}/messages",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "messageStats",
  "method": "GET",
  "path": "/sdk-apps/{id}/messages/{messageId}/stats",
  "pathParams": [
   "id",
   "messageId"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "messagesCsv",
  "method": "GET",
  "path": "/sdk-apps/{id}/messages/export.csv",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "analytics",
  "method": "GET",
  "path": "/sdk-apps/{id}/analytics",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "insights",
  "method": "GET",
  "path": "/sdk-apps/{id}/insights",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "transports",
  "method": "GET",
  "path": "/sdk-apps/{id}/transports",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "setApns",
  "method": "PUT",
  "path": "/sdk-apps/{id}/apns",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "deleteApns",
  "method": "DELETE",
  "path": "/sdk-apps/{id}/apns",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "setWebpush",
  "method": "POST",
  "path": "/sdk-apps/{id}/webpush",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "deleteWebpush",
  "method": "DELETE",
  "path": "/sdk-apps/{id}/webpush",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "listAutomations",
  "method": "GET",
  "path": "/sdk-apps/{id}/automations",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "createAutomation",
  "method": "POST",
  "path": "/sdk-apps/{id}/automations",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "updateAutomation",
  "method": "PATCH",
  "path": "/sdk-apps/{id}/automations/{aid}",
  "pathParams": [
   "id",
   "aid"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "deleteAutomation",
  "method": "DELETE",
  "path": "/sdk-apps/{id}/automations/{aid}",
  "pathParams": [
   "id",
   "aid"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "automationRuns",
  "method": "GET",
  "path": "/sdk-apps/{id}/automations/{aid}/runs",
  "pathParams": [
   "id",
   "aid"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "listForms",
  "method": "GET",
  "path": "/sdk-apps/{id}/forms",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "createForm",
  "method": "POST",
  "path": "/sdk-apps/{id}/forms",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "updateForm",
  "method": "PATCH",
  "path": "/sdk-apps/{id}/forms/{fid}",
  "pathParams": [
   "id",
   "fid"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "deleteForm",
  "method": "DELETE",
  "path": "/sdk-apps/{id}/forms/{fid}",
  "pathParams": [
   "id",
   "fid"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "formStats",
  "method": "GET",
  "path": "/sdk-apps/{id}/forms/{fid}/stats",
  "pathParams": [
   "id",
   "fid"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "listFeeds",
  "method": "GET",
  "path": "/sdk-apps/{id}/feeds",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "createFeed",
  "method": "POST",
  "path": "/sdk-apps/{id}/feeds",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "updateFeed",
  "method": "PATCH",
  "path": "/sdk-apps/{id}/feeds/{fid}",
  "pathParams": [
   "id",
   "fid"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "deleteFeed",
  "method": "DELETE",
  "path": "/sdk-apps/{id}/feeds/{fid}",
  "pathParams": [
   "id",
   "fid"
  ],
  "files": []
 },
 {
  "prop": "push",
  "name": "checkFeed",
  "method": "POST",
  "path": "/sdk-apps/{id}/feeds/{fid}/check",
  "pathParams": [
   "id",
   "fid"
  ],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "listRoutes",
  "method": "GET",
  "path": "/voip/routes",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "putRoute",
  "method": "PUT",
  "path": "/voip/routes/{numberId}",
  "pathParams": [
   "numberId"
  ],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "deleteRoute",
  "method": "DELETE",
  "path": "/voip/routes/{numberId}",
  "pathParams": [
   "numberId"
  ],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "routePreview",
  "method": "GET",
  "path": "/voip/routes/{numberId}/preview",
  "pathParams": [
   "numberId"
  ],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "listGroups",
  "method": "GET",
  "path": "/voip/groups",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "createGroup",
  "method": "POST",
  "path": "/voip/groups",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "updateGroup",
  "method": "PUT",
  "path": "/voip/groups/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "deleteGroup",
  "method": "DELETE",
  "path": "/voip/groups/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "listIvrs",
  "method": "GET",
  "path": "/voip/ivrs",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "createIvr",
  "method": "POST",
  "path": "/voip/ivrs",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "updateIvr",
  "method": "PUT",
  "path": "/voip/ivrs/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "deleteIvr",
  "method": "DELETE",
  "path": "/voip/ivrs/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "listTimeConditions",
  "method": "GET",
  "path": "/voip/time-conditions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "createTimeCondition",
  "method": "POST",
  "path": "/voip/time-conditions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "updateTimeCondition",
  "method": "PUT",
  "path": "/voip/time-conditions/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "deleteTimeCondition",
  "method": "DELETE",
  "path": "/voip/time-conditions/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "listExtensions",
  "method": "GET",
  "path": "/voip/extensions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "createExtension",
  "method": "POST",
  "path": "/voip/extensions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "updateExtension",
  "method": "PUT",
  "path": "/voip/extensions/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipRouting",
  "name": "deleteExtension",
  "method": "DELETE",
  "path": "/voip/extensions/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipSip",
  "name": "list",
  "method": "GET",
  "path": "/voip/sip-accounts",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipSip",
  "name": "create",
  "method": "POST",
  "path": "/voip/sip-accounts",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipSip",
  "name": "update",
  "method": "PATCH",
  "path": "/voip/sip-accounts/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipSip",
  "name": "config",
  "method": "GET",
  "path": "/voip/sip-accounts/{id}/config",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipSip",
  "name": "credentials",
  "method": "POST",
  "path": "/voip/sip-accounts/{id}/credentials",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipSip",
  "name": "sync",
  "method": "POST",
  "path": "/voip/sip-accounts/{id}/sync",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipSip",
  "name": "rotate",
  "method": "POST",
  "path": "/voip/sip-accounts/{id}/rotate",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipSip",
  "name": "delete",
  "method": "DELETE",
  "path": "/voip/sip-accounts/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipSip",
  "name": "settings",
  "method": "PUT",
  "path": "/voip/sip-accounts/{id}/settings",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipLive",
  "name": "hangup",
  "method": "POST",
  "path": "/voip/calls/{id}/hangup",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipLive",
  "name": "hold",
  "method": "POST",
  "path": "/voip/calls/{id}/hold",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipLive",
  "name": "transfer",
  "method": "POST",
  "path": "/voip/calls/{id}/transfer",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipLive",
  "name": "spy",
  "method": "POST",
  "path": "/voip/calls/{id}/spy",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipLive",
  "name": "listConferences",
  "method": "GET",
  "path": "/voip/conferences",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipLive",
  "name": "createConference",
  "method": "POST",
  "path": "/voip/conferences",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipLive",
  "name": "addParticipant",
  "method": "POST",
  "path": "/voip/conferences/{id}/participants",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipLive",
  "name": "endConference",
  "method": "POST",
  "path": "/voip/conferences/{id}/end",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipCampaign",
  "name": "list",
  "method": "GET",
  "path": "/voip/campaigns",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipCampaign",
  "name": "create",
  "method": "POST",
  "path": "/voip/campaigns",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipCampaign",
  "name": "get",
  "method": "GET",
  "path": "/voip/campaigns/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipCampaign",
  "name": "targets",
  "method": "GET",
  "path": "/voip/campaigns/{id}/targets",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipCampaign",
  "name": "results",
  "method": "GET",
  "path": "/voip/campaigns/{id}/results",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipCampaign",
  "name": "start",
  "method": "POST",
  "path": "/voip/campaigns/{id}/start",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipCampaign",
  "name": "pause",
  "method": "POST",
  "path": "/voip/campaigns/{id}/pause",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipCampaign",
  "name": "cancel",
  "method": "POST",
  "path": "/voip/campaigns/{id}/cancel",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipCampaign",
  "name": "createVoiceConfirm",
  "method": "POST",
  "path": "/voice-confirm",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipCampaign",
  "name": "listVoiceConfirm",
  "method": "GET",
  "path": "/voice-confirm",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipCampaign",
  "name": "getVoiceConfirm",
  "method": "GET",
  "path": "/voice-confirm/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipCampaign",
  "name": "otpVoices",
  "method": "GET",
  "path": "/voip/otp-voices",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipRecords",
  "name": "list",
  "method": "GET",
  "path": "/voip/recordings",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipRecords",
  "name": "get",
  "method": "GET",
  "path": "/voip/recordings/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipRecords",
  "name": "link",
  "method": "POST",
  "path": "/voip/recordings/{id}/link",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipRecords",
  "name": "transcribe",
  "method": "POST",
  "path": "/voip/recordings/{id}/transcribe",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipRecords",
  "name": "delete",
  "method": "DELETE",
  "path": "/voip/recordings/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipReports",
  "name": "summary",
  "method": "GET",
  "path": "/voip/reports/summary",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipReports",
  "name": "calls",
  "method": "GET",
  "path": "/voip/reports/calls",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipReports",
  "name": "csv",
  "method": "GET",
  "path": "/voip/reports/calls.csv",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipReports",
  "name": "listBlock",
  "method": "GET",
  "path": "/voip/blocklist",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipReports",
  "name": "addBlock",
  "method": "POST",
  "path": "/voip/blocklist",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipReports",
  "name": "removeBlock",
  "method": "DELETE",
  "path": "/voip/blocklist/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipReports",
  "name": "pricingMine",
  "method": "GET",
  "path": "/voip/pricing",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipFlow",
  "name": "list",
  "method": "GET",
  "path": "/voip/flows",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipFlow",
  "name": "get",
  "method": "GET",
  "path": "/voip/flows/{numberId}",
  "pathParams": [
   "numberId"
  ],
  "files": []
 },
 {
  "prop": "voipFlow",
  "name": "save",
  "method": "PUT",
  "path": "/voip/flows/{numberId}",
  "pathParams": [
   "numberId"
  ],
  "files": []
 },
 {
  "prop": "voipFlow",
  "name": "delete",
  "method": "DELETE",
  "path": "/voip/flows/{numberId}",
  "pathParams": [
   "numberId"
  ],
  "files": []
 },
 {
  "prop": "voipFlow",
  "name": "publish",
  "method": "POST",
  "path": "/voip/flows/{numberId}/publish",
  "pathParams": [
   "numberId"
  ],
  "files": []
 },
 {
  "prop": "voipFlow",
  "name": "unpublish",
  "method": "POST",
  "path": "/voip/flows/{numberId}/unpublish",
  "pathParams": [
   "numberId"
  ],
  "files": []
 },
 {
  "prop": "voipFlow",
  "name": "import",
  "method": "POST",
  "path": "/voip/flows/{numberId}/import",
  "pathParams": [
   "numberId"
  ],
  "files": []
 },
 {
  "prop": "voipFlow",
  "name": "simulate",
  "method": "POST",
  "path": "/voip/flows/{numberId}/simulate",
  "pathParams": [
   "numberId"
  ],
  "files": []
 },
 {
  "prop": "voipFlow",
  "name": "check",
  "method": "POST",
  "path": "/voip/flows/check",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipFlow",
  "name": "layout",
  "method": "POST",
  "path": "/voip/flows/layout",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipFlow",
  "name": "ai",
  "method": "POST",
  "path": "/voip/flows/ai/draft",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipNotify",
  "name": "listSecrets",
  "method": "GET",
  "path": "/voip/notify/secrets",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipNotify",
  "name": "createSecret",
  "method": "POST",
  "path": "/voip/notify/secrets",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipNotify",
  "name": "deleteSecret",
  "method": "DELETE",
  "path": "/voip/notify/secrets/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipNotify",
  "name": "notifyJobs",
  "method": "GET",
  "path": "/voip/notify/jobs",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipNotify",
  "name": "listDialActions",
  "method": "GET",
  "path": "/voip/dial-actions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipNotify",
  "name": "createDialAction",
  "method": "POST",
  "path": "/voip/dial-actions",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipNotify",
  "name": "updateDialAction",
  "method": "PUT",
  "path": "/voip/dial-actions/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipNotify",
  "name": "deleteDialAction",
  "method": "DELETE",
  "path": "/voip/dial-actions/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "list",
  "method": "GET",
  "path": "/voip/workspaces",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "create",
  "method": "POST",
  "path": "/voip/workspaces",
  "pathParams": [],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "get",
  "method": "GET",
  "path": "/voip/workspaces/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "rename",
  "method": "PATCH",
  "path": "/voip/workspaces/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "delete",
  "method": "DELETE",
  "path": "/voip/workspaces/{id}",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "rotateAgent",
  "method": "POST",
  "path": "/voip/workspaces/{id}/agent/rotate",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "getServer",
  "method": "GET",
  "path": "/voip/workspaces/{id}/server",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "putServer",
  "method": "PUT",
  "path": "/voip/workspaces/{id}/server",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "attachNumber",
  "method": "POST",
  "path": "/voip/workspaces/{id}/numbers",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "detachNumber",
  "method": "DELETE",
  "path": "/voip/workspaces/{id}/numbers/{numberId}",
  "pathParams": [
   "id",
   "numberId"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "registerOwnNumbers",
  "method": "POST",
  "path": "/voip/workspaces/{id}/own-numbers",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "createTrunk",
  "method": "POST",
  "path": "/voip/workspaces/{id}/trunks",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "trunkPlatform",
  "method": "POST",
  "path": "/voip/workspaces/{id}/trunks/platform",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "updateTrunk",
  "method": "PUT",
  "path": "/voip/workspaces/{id}/trunks/{trunkId}",
  "pathParams": [
   "id",
   "trunkId"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "loginTrunk",
  "method": "POST",
  "path": "/voip/workspaces/{id}/trunks/{trunkId}/login",
  "pathParams": [
   "id",
   "trunkId"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "syncTrunk",
  "method": "POST",
  "path": "/voip/workspaces/{id}/trunks/{trunkId}/sync",
  "pathParams": [
   "id",
   "trunkId"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "checkTrunk",
  "method": "POST",
  "path": "/voip/workspaces/{id}/trunks/check",
  "pathParams": [
   "id"
  ],
  "files": []
 },
 {
  "prop": "voipWorkspaces",
  "name": "deleteTrunk",
  "method": "DELETE",
  "path": "/voip/workspaces/{id}/trunks/{trunkId}",
  "pathParams": [
   "id",
   "trunkId"
  ],
  "files": []
 }
] as const;
