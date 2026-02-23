import { supabase } from '@/lib/supabaseClient';

export async function POST(request: Request) {
  try {
    // Check if about page exists
    const { data: existing } = await supabase
      .from('cms_about_page')
      .select('id')
      .limit(1)
      .single();

    if (existing) {
      return Response.json({ message: 'About page already exists' }, { status: 200 });
    }

    // Create default about page
    const { data, error } = await supabase
      .from('cms_about_page')
      .insert([
        {
          hero_title: 'Tailored Experiences, Personal Service',
          hero_subtitle: 'At Canterra Management, we believe that exceptional property management is built on relationships, attention to detail, and an unwavering commitment to excellence.',
          story_title: 'Our Story',
          story_heading: 'Built on a Foundation of Trust',
          story_paragraph_1: 'Canterra Management was founded with a clear vision: to redefine property management through personalized service and meticulous attention to every detail. We understood that properties are more than investments—they\'re homes, businesses, and dreams.',
          story_paragraph_2: 'Over the years, we\'ve grown from managing a handful of residential properties to overseeing an extensive portfolio of residential, commercial, and mixed-use developments. Our growth has been organic, built on referrals and the trust we\'ve earned from our clients.',
          story_paragraph_3: 'Today, we continue to uphold the same principles that guided us from the beginning: quality, care, and an unwavering commitment to our clients\' success.',
          story_image_alt: 'Canterra Management Office',
          mission_title: 'Our Mission & Values',
          mission_subtitle: 'We\'re driven by a commitment to excellence in everything we do.',
          mission_description: 'Our mission guides our day-to-day operations and helps us make decisions that benefit our clients, our team, and the communities we serve.',
          values_data: [
            { title: 'Quality', title_ar: 'الجودة', description: 'We maintain the highest standards in every property we manage' },
            { title: 'Care', title_ar: 'الرعاية', description: 'We genuinely care about our clients\' success and satisfaction' },
            { title: 'Accountability', title_ar: 'المساءلة', description: 'We take responsibility for our actions and results' },
            { title: 'Innovation', title_ar: 'الابتكار', description: 'We embrace modern solutions to improve property management' },
          ],
          expertise_title: 'Our Expertise',
          expertise_subtitle: 'Decades of combined experience across all property types.',
          team_title: 'Meet Our Leadership',
          team_subtitle: 'Our leadership team brings together decades of experience in property management and real estate.',
          why_title: 'Why Choose Canterra Management',
          why_subtitle: 'What sets us apart from other property management companies.',
          status: 'published',
        },
      ])
      .select()
      .single();

    if (error) {
      console.error('Error creating about page:', error);
      return Response.json({ error: 'Failed to create about page' }, { status: 500 });
    }

    return Response.json({ data, message: 'About page initialized successfully' }, { status: 201 });
  } catch (error) {
    console.error('Error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
