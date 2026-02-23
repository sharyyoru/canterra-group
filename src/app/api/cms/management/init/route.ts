import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function POST(request: NextRequest) {
  try {
    const { data: existing } = await supabase
      .from('cms_management_page')
      .select('id')
      .limit(1);

    if (existing && existing.length > 0) {
      return NextResponse.json(
        { message: 'Management page already initialized' },
        { status: 200 }
      );
    }

    const { data, error } = await supabase
      .from('cms_management_page')
      .insert([
        {
          hero_label: 'Management Division',
          hero_label_ar: 'قسم الإدارة',
          hero_title: 'Comprehensive Property Management Solutions',
          hero_title_ar: 'حلول إدارة الممتلكات الشاملة',
          hero_subtitle: 'We provide professional property management services tailored to your commercial and residential properties.',
          hero_subtitle_ar: 'نحن نقدم خدمات إدارة ممتلكات احترافية مصممة لمقتنياتك التجارية والسكنية.',
          hero_cta_primary: 'Learn More',
          hero_cta_primary_ar: 'تعرف على المزيد',
          hero_cta_secondary: 'Contact Us',
          hero_cta_secondary_ar: 'تواصل معنا',
          
          services_label: 'Our Services',
          services_label_ar: 'خدماتنا',
          services_title: 'Professional Property Management',
          services_title_ar: 'إدارة الممتلكات الاحترافية',
          services_description: 'From maintenance coordination to tenant relations and financial management, we handle all aspects of your property.',
          services_description_ar: 'من تنسيق الصيانة إلى علاقات المستأجرين والإدارة المالية، نتولى جميع جوانب ممتلكاتك.',
          services_cta_text: 'View All Services',
          services_cta_text_ar: 'عرض جميع الخدمات',
          
          stat1_value: '500+',
          stat1_value_ar: '500+',
          stat1_label: 'Properties Managed',
          stat1_label_ar: 'ممتلكات مُدارة',
          stat2_value: '95%',
          stat2_value_ar: '95%',
          stat2_label: 'Tenant Retention',
          stat2_label_ar: 'حفاظ على المستأجرين',
          stat3_value: '24/7',
          stat3_value_ar: '24/7',
          stat3_label: 'Support Available',
          stat3_label_ar: 'دعم متاح',
          stat4_value: '15+',
          stat4_value_ar: '15+',
          stat4_label: 'Years Experience',
          stat4_label_ar: 'سنوات الخبرة',
          
          portfolio_label: 'Featured Projects',
          portfolio_label_ar: 'المشاريع المميزة',
          portfolio_title: 'Our Portfolio',
          portfolio_title_ar: 'محفظتنا',
          portfolio_link_text: 'View Projects',
          portfolio_link_text_ar: 'عرض المشاريع',
          
          cta_title: 'Ready to Get Started?',
          cta_title_ar: 'هل أنت مستعد للبدء؟',
          cta_description: 'Contact our team today to discuss your property management needs.',
          cta_description_ar: 'تواصل معنا اليوم لمناقشة احتياجاتك من إدارة الممتلكات.',
          cta_button_text: 'Get in Touch',
          cta_button_text_ar: 'تواصل معنا',
          
          status: 'published',
        },
      ])
      .select()
      .single();

    if (error) {
      return NextResponse.json(
        { error: `Failed to initialize management page: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { message: 'Management page initialized successfully', data },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: `Server error: ${error}` },
      { status: 500 }
    );
  }
}
