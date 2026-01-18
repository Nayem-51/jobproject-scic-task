import { NextResponse } from 'next/server';
import { getCollection } from '@/lib/dbConnect';
import { ObjectId } from 'mongodb';

// GET /api/items - Get all items
export async function GET() {
  try {
    const collection = await getCollection('items');
    const items = await collection.find({}).sort({ createdAt: -1 }).toArray();
    console.log(`📦 Fetched ${items.length} items from MongoDB`);
    
    // Convert ObjectId to string for JSON response
    const formattedItems = items.map(item => ({
      id: item._id ? item._id.toString() : item.id,
      name: item.name,
      description: item.description || '',
      price: item.price,
      image: item.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
      category: item.category || "General",
      createdAt: item.createdAt
    }));
    
    return NextResponse.json(formattedItems);
  } catch (error) {
    console.error('❌ Error fetching items:', error);
    // Return empty array instead of error for graceful degradation
    return NextResponse.json([], { status: 200 });
  }
}

// POST /api/items - Create a new item
export async function POST(request) {
  try {
    const body = await request.json();
    const { name, description, price, image, category } = body;
    
    // Basic Validation
    if (!name || !price) {
      return NextResponse.json(
        { message: 'Invalid data: Name and Price are required.' },
        { status: 400 }
      );
    }

    const newItem = {
      name: name.trim(),
      description: description ? description.trim() : '',
      price: parseFloat(price),
      image: image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
      category: category || "General",
      createdAt: new Date().toISOString()
    };

    const collection = await getCollection('items');
    const result = await collection.insertOne(newItem);
    console.log('✅ Item saved to MongoDB with ID:', result.insertedId);
    
    // Fetch the inserted document to return it
    const insertedItem = await collection.findOne({ _id: result.insertedId });
    if (!insertedItem) {
      throw new Error('Item was inserted but could not be retrieved');
    }
    
    const formattedItem = {
      id: insertedItem._id.toString(),
      name: insertedItem.name,
      description: insertedItem.description || '',
      price: insertedItem.price,
      image: insertedItem.image || "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800",
      category: insertedItem.category || "General",
      createdAt: insertedItem.createdAt
    };
    
    console.log('📤 Returning formatted item:', formattedItem);
    return NextResponse.json(formattedItem, { status: 201 });
  } catch (error) {
    console.error('❌ Error creating item:', error);
    return NextResponse.json(
      { message: 'Failed to save item to database.' },
      { status: 500 }
    );
  }
}
