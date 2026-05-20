const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_KEY = 'YOUR_SUPABASE_ANON_KEY';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

async function saveInquiry(data) {
  const { data: result, error } = await supabase
    .from('inquiries')
    .insert([
      {
        company: data.company,
        email: data.email,
        phone: data.phone,
        item: data.item,
        quantity: data.quantity,
        unit_price: data.unit_price,
        other: data.other,
        created_at: new Date().toISOString()
      }
    ]);

  if (error) {
    console.error('Error saving inquiry:', error);
    return false;
  }
  return true;
}

async function loadMessages() {
  const { data: messages, error } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(10);

  if (error) {
    console.error('Error loading messages:', error);
    return [];
  }
  return messages;
}

async function saveMessage(data) {
  const { data: result, error } = await supabase
    .from('messages')
    .insert([
      {
        company: data.company,
        email: data.email,
        phone: data.phone,
        item: data.item,
        quantity: data.quantity,
        unit_price: data.unit_price,
        other: data.other,
        views: 0,
        created_at: new Date().toISOString()
      }
    ]);

  if (error) {
    console.error('Error saving message:', error);
    return false;
  }
  return true;
}

async function incrementViews(messageId) {
  const { data, error } = await supabase.rpc('increment_message_views', {
    message_id: messageId
  });
}

window.saveInquiryToSupabase = saveInquiry;
window.loadMessages = loadMessages;
window.saveMessageToSupabase = saveMessage;
window.incrementMessageViews = incrementViews;
window.getTotalInquiryCount = getTotalInquiryCount;

async function getTotalInquiryCount() {
  const { count, error } = await supabase
    .from('inquiries')
    .select('*', { count: 'exact', head: true });

  if (error) {
    console.error('Error getting count:', error);
    return 0;
  }
  return count || 0;
}