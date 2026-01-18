import { NextResponse } from 'next/server';
import { getCollection } from '@/lib/dbConnect';
import { ObjectId } from 'mongodb';

// GET /api/items/[id] - Get a single item by ID
export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const collection = await getCollection('items');
    let item;
    
    // Try to find by ObjectId first, then by string id
    if (ObjectId.isValid(id)) {
      item = await collection.findOne({ _id: new ObjectId(id) });
    }
    
    if (!item) {
      item = await collection.findOne({ id: id });
    }
    
    if (!item) {
      return NextResponse.json(
        { message: 'Item not found' },
        { status: 404 }
      );
    }
    
    // Convert ObjectId to string
    const formattedItem = {
      ...item,
      id: item._id ? item._id.toString() : item.id,
      _id: undefined
    };
    
    return NextResponse.json(formattedItem);
  } catch (error) {
    console.error('Error fetching item:', error);
    return NextResponse.json(
      { error: 'Internal Server Error' },
      { status: 500 }
    );
  }
}
